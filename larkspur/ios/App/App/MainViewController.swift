import UIKit
import Capacitor

/// The screen that shows the game. It adds the plugins that live inside this app rather
/// than in an npm package: CloudSave, the iCloud copy of the saved town.
class MainViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(CloudSavePlugin())
    }
}
