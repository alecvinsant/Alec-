package com.larkspurjunction.game;

import android.annotation.TargetApi;
import android.os.Build;
import android.os.Bundle;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Android can stop the game's web page to free memory while the app is in the
        // background. Left alone, that closes the whole app and counts as a crash in
        // Play Console. Instead, start the screen again: the game reloads from its save.
        if (bridge != null) {
            bridge.addWebViewListener(new WebViewListener() {
                @Override
                @TargetApi(Build.VERSION_CODES.O)
                public boolean onRenderProcessGone(WebView webView, RenderProcessGoneDetail detail) {
                    getWindow().getDecorView().post(() -> recreate());
                    return true;
                }
            });
        }
    }
}
