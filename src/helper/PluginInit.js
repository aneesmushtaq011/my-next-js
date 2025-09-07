"use client";
import { useEffect } from "react";

export default function PluginInit() {
    useEffect(() => {
        if (typeof window === "undefined") return;
        try {
            // client-only JS
            require("bootstrap/dist/js/bootstrap.bundle.min.js");
            // Don't import global CSS here. Move CSS imports to pages/_app.js:
            // import "react-quill/dist/quill.snow.css";
            // import "react-toastify/dist/ReactToastify.css";
            // import "react-modal-video/css/modal-video.min.css";
        } catch (e) {
            console.warn("PluginInit load failed:", e.message);
        }
    }, []);

    return null;
}
