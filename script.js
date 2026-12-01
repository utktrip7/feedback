import { fall } from "lwkfall";

const fx = fall("sakura"); // starts right away

fx.setPreset("snow"); // old petals finish falling while snow drifts in
fx.stop(); // pause
fx.start(); // resume
fx.destroy(); // remove the canvas and every listener
