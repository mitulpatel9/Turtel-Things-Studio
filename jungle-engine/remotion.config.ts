import {Config} from '@remotion/cli/config';
Config.setChromiumOpenGlRenderer('angle');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
// Not needed in a short-path folder (Remotion uses its own headless browser in node_modules/.remotion).
// If renders fail with "spawn ... ENOENT", see section 11 of the production guide.
