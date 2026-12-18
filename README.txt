TALKING AVATAR 5.2 • 2D edition

Open robot-demo.html in Edge or Chrome. Select a voice in All avatars & voices, click Save settings and Done, then play the same sample twice. The first pass measures the voice. The second can also use observed word lengths. The delay slider under the demo text works while speech plays and saves for the selected voice when released. Increase it if the lips move early, decrease it if they move late. The slider changes the picture timing only. For a real comparison keep the text, pitch and speed unchanged between plays.

All six characters are SVG illustrations. Choose Alex, Maya, Sunburst, Nova, Pixel or Mint. If a saved avatar is unavailable the component uses Sunburst and keeps your voice settings. Voice availability, sound latency and autoplay depend on your browser. Local voices are labelled. Remote voices may send text to their provider.

Website installation
Keep talking-robot.js and NOTICES.txt together. The demo and src folder are optional.

<script defer src="./talking-robot.js"></script>
<talking-robot autoplay floating target="main"></talking-robot>

Remove autoplay to start manually. Add data-no-read to content you want skipped. Click Play if the browser blocks autoplay. Use storage-key to separate preference profiles. The demo uses the 2d-demo profile. Save settings remembers voice, speed, pitch, volume, avatar, delay and automatic reading on the site. Drag the face or grip. Minimise keeps speech playing. Close stops playback. Call element.open() to show the widget again.

After the element connects, call element.selectAvatar('male') for Alex or element.selectAvatar('female') for Maya. Other IDs are classic, nova, pixel, mint. Use element.showSettings(), element.readPage(), element.speak('Hello') and element.stop().

Timing
The English pronunciation dictionary supplies weighted sound sequences. Word callbacks anchor the visual clock. Short and long sounds use different durations. On a repeated passage, matching words reuse measured durations from the last completed passage in memory. Timing estimates and manual delays are saved per voice, with separate pace estimates per speed. Spoken text is never written to localStorage. Without word events, animation uses estimated timing and completed passage lengths. Precision varies, especially with remote voices, accents and languages outside English. This is not audio waveform alignment.

The pronunciation dictionary is included in the script. For development, run npm install and npm run build in src. The prebuilt script needs no installation. Keep the dictionary notices with distributions.
