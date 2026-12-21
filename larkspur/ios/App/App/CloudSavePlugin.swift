import Foundation
import Capacitor

/// Keeps a copy of the saved town in iCloud (key-value storage), so it comes back after the
/// app is deleted and installed again, or on a new iPhone or iPad signed in to the same
/// Apple Account. The game decides what to keep; this plugin only stores and lists.
///
/// Each town is stored under its own key ("town.<id>"), so a brand-new game on a new phone
/// can never overwrite an older town before iCloud has delivered it.
///
/// Needs the iCloud capability with "Key-value storage" ticked (App.entitlements).
/// Without it, or when the player is not signed in to iCloud, saving simply stays on the phone.
@objc(CloudSavePlugin)
public class CloudSavePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "CloudSavePlugin"
    public let jsName = "CloudSave"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "list", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "remove", returnType: CAPPluginReturnPromise)
    ]

    private let store = NSUbiquitousKeyValueStore.default
    private let prefix = "town."

    override public func load() {
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(changedElsewhere(_:)),
            name: NSUbiquitousKeyValueStore.didChangeExternallyNotification,
            object: store
        )
        // Starts the download of anything saved from another device.
        store.synchronize()
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }

    private var signedIn: Bool {
        return FileManager.default.ubiquityIdentityToken != nil
    }

    /// iCloud delivered a change: the first download after installing, a save from
    /// another device, or the player signing in to a different account.
    @objc func changedElsewhere(_ note: Notification) {
        let reason = (note.userInfo?[NSUbiquitousKeyValueStoreChangeReasonKey] as? Int) ?? -1
        notifyListeners("change", data: ["reason": reason])
    }

    /// Every town in iCloud, as { towns: { "town.<id>": "<saved json>" }, signedIn }.
    @objc func list(_ call: CAPPluginCall) {
        store.synchronize()
        var towns = JSObject()
        for (key, value) in store.dictionaryRepresentation {
            if key.hasPrefix(prefix), let json = value as? String {
                towns[key] = json
            }
        }
        call.resolve(["towns": towns, "signedIn": signedIn])
    }

    @objc func set(_ call: CAPPluginCall) {
        guard let key = call.getString("key"), key.hasPrefix(prefix),
              let value = call.getString("value") else {
            call.reject("A town key and a saved town are needed")
            return
        }
        store.set(value, forKey: key)
        store.synchronize()
        call.resolve(["signedIn": signedIn])
    }

    @objc func remove(_ call: CAPPluginCall) {
        guard let key = call.getString("key"), key.hasPrefix(prefix) else {
            call.reject("A town key is needed")
            return
        }
        store.removeObject(forKey: key)
        store.synchronize()
        call.resolve()
    }
}
