// English translation of Privacy.jsx. Keep it in step with the Korean page;
// the Korean version prevails. Update only the effective date on revision
// (the first-written date is fixed).
const EFFECTIVE_DATE = "January 7, 2027";
const FIRST_WRITTEN_DATE = "July 29, 2026";

export default function PrivacyPolicyEnPage() {
  return (
    <>

      <main lang="en">
        <section >
          <div >
            <h1 >
              Privacy Policy
            </h1>
            <p >
              Effective date: {EFFECTIVE_DATE} ｜ First written: {FIRST_WRITTEN_DATE}
            </p>
            <p >
              <strong >Notice of changes (posted December 31, 2026)</strong>:
              This revised policy takes effect on {EFFECTIVE_DATE}. The only
              changes are in Sections 2 and 3, about Moa's iCloud setting;
              nothing changes for the other apps. With the setting on, Moa
              downloads originals from your iCloud Photos not only when it
              organizes screenshots but also when you open one. The setting is
              still off by default. The policy in effect since December 31,
              2026 applies through January 6, 2027, and versions of Moa
              released until then do not download an original when you open a
              screenshot. Downloading on opening is included starting with
              versions released on or after the effective date.
            </p>
            <p >
              <strong >Glass Camera correction (posted December 29, 2026)</strong>:
              The previous policy said that Glass Camera has no advertising SDK
              and does not communicate over the network. That was wrong: since
              version 1.0.2 it shows Google AdMob ads and presents the App
              Tracking Transparency prompt. We corrected Sections 2, 5, 7, 8 and
              9 on this point, and Sections 3, 4 and 7 on how captures are kept.
              What this policy says about Glass Camera already applies to the
              version now available, without waiting for the effective date.
            </p>
            <p >
              <strong >Swing Golf correction (posted December 31, 2026)</strong>:
              The previous policy described saving a score card image, which the
              game no longer does, and left out Game Center sign-in and
              leaderboards, the new-version check, friend challenge links, and
              the nickname, ghost and streak stored on the device. We corrected
              Sections 2, 4, 5 and 7 on these points. What this policy says about
              Swing Golf applies to the version now available.
            </p>
            <p >
              <a href="/privacy" lang="ko">한국어</a>
            </p>
            <p >
              This is an English translation. If it differs from the{" "}
              <a href="/privacy">Korean version</a>, the Korean version prevails.
            </p>

            <div >
              <section>
                <h2 >1. Who this policy covers and its scope</h2>
                <p >
                  This policy applies to the following applications distributed
                  by <strong >letspets</strong> (developer: 4sizn, a one-person
                  maker) and to this website.
                </p>
                <ul >
                  <li >
                    <h3 >Garden Eel Cove</h3>
                    <p >
                      Desktop app ｜ macOS, Windows ｜ Distributed via GitHub Releases
                    </p>
                  </li>
                  <li >
                    <h3 >Lonely Candle</h3>
                    <p >
                      Mobile app ｜ Android, iOS ｜ Distributed via GitHub Releases (APK),
                      App Store
                    </p>
                  </li>
                  <li >
                    <h3 >Swing Golf</h3>
                    <p >
                      Mobile game ｜ iOS ｜ Distributed via the App Store
                    </p>
                  </li>
                  <li >
                    <h3 >Moa</h3>
                    <p >
                      Mobile app ｜ iOS ｜ Distributed via the App Store
                    </p>
                  </li>
                  <li >
                    <h3 >Cloud Minesweeper</h3>
                    <p >
                      Mobile app ｜ iOS · Android ｜ Distributed via the App Store · Google Play
                    </p>
                  </li>
                  <li >
                    <h3 >Glass Camera</h3>
                    <p >
                      Mobile app ｜ iOS ｜ Distributed via the App Store
                    </p>
                  </li>
                  <li >
                    <h3 >letspets: Games for Dogs</h3>
                    <p >
                      Mobile game ｜ iOS (iPhone · iPad) ｜ Distributed via the App Store
                    </p>
                  </li>
                  <li >
                    <h3 >letspets website</h3>
                    <p >
                      This site ｜ Static pages
                    </p>
                  </li>
                </ul>
              </section>

              <section>
                <h2 >
                  2. Information collected and processed
                </h2>
                <p >
                  Garden Eel Cove and letspets: Games for Dogs do
                  not include any advertising or analytics SDK. letspets: Games
                  for Dogs does not communicate over the network. Glass Camera
                  includes the Google Mobile Ads SDK since version 1.0.2; apart
                  from that SDK's ad-related traffic and, from version 1.0.3, the
                  ad consent check, it performs no network requests.
                  Apart from ad requests, the ad consent check, the new-version check and, if you turn it on,
                  the iCloud original download, Moa performs no network requests. The new-version check runs when you open
                  the app and sends only the app bundle ID and device region to
                  Apple's App Store lookup address (itunes.apple.com) to get the latest version number. Moa's ‘Also organize and
                  view screenshots stored only in iCloud’ setting is off by default; while
                  it is off, screenshots whose original is stored only in iCloud are
                  skipped, and opening one downloads nothing. If you turn it on, Moa asks
                  Apple Photos (PhotoKit) to download those originals from your iCloud
                  Photos when screenshots are organized and when you open one, so they can
                  be analyzed or shown on the device. This uses data and storage, and no
                  images or analysis results are sent to Apple or anywhere else. Library
                  thumbnails are never downloaded from iCloud, whatever the setting. letspets: Games for Dogs creates no account
                  and does not collect any information, including photos, or
                  send it off the device. Moa, Cloud Minesweeper and Glass
                  Camera do not send photos, videos or analysis results to a
                  server, and none of the three apps creates an account. Lonely
                  Candle, Swing Golf and Cloud Minesweeper also do not directly
                  collect or ask for accounts, contacts, location, photos or
                  files, or payment information. How Swing Golf uses Apple Game
                  Center is described separately later in this section. However, to serve and measure
                  the ads shown in Moa, Lonely Candle, Swing Golf, Cloud
                  Minesweeper and Glass Camera (since version 1.0.2) and to
                  prevent fraud, the
                  Google Mobile Ads SDK (AdMob) may automatically process the
                  following information.
                </p>
                <ul >
                  <li>Advertising identifiers and device and app information</li>
                  <li>Network information such as IP address</li>
                  <li>Ad display and interaction information, and ad performance measurement information</li>
                  <li>Diagnostic and fraud-prevention information from the ad-serving process</li>
                </ul>
                <p >
                  Google processes this information for ad serving, measurement,
                  security and policy compliance, and Google's Privacy Policy
                  governs the scope of processing and how it is retained.
                  letspets does not access or sell the raw identifiers collected
                  by the ad SDK.
                </p>
                <p >
                  Moa requests non-personalized ads only (npa=1). It does not
                  present the App Tracking Transparency prompt and does not use
                  the advertising identifier (IDFA). Screenshot images,
                  recognized text, tags and categories are never included in an
                  ad request, and ads are not selected from the contents of your
                  library.
                </p>
                <p >
                  Since version 1.0.2, Glass Camera may show a full-screen ad before
                  it opens the recent capture screen. It does not limit requests to
                  non-personalized ads, so personalized ads may appear. When you
                  open the app, it presents the App Tracking Transparency prompt
                  after checking the camera permission, and the ad SDK can use the
                  advertising identifier (IDFA) only if you allow it. If you
                  decline, ads may still appear and every feature works the same.
                  You can change this choice at any time in iOS Settings under
                  Privacy &amp; Security &gt; Tracking. The app does not put camera
                  frames, photos or videos you take, or recorded sound into ad
                  requests.
                </p>
                <p >
                  Swing Golf does not create an account of its own, but it asks
                  you to sign in to Apple Game Center when you open the app. If
                  you are signed in, finishing a 3-hole course, or the daily
                  challenge for the first time that day, sends your score
                  (strokes or time) and the time you took to a Game Center
                  leaderboard. Leaderboard scores and your Game Center nickname
                  are visible to other Game Center users. To show rankings on the
                  results screen, the game receives your rank and the nicknames
                  and scores of the top five players. If you have never set an
                  in-game nickname, the game saves up to 12 characters of your
                  Game Center nickname as your in-game nickname; you can change or
                  clear it in the game's settings. If you do not sign in, no
                  scores are sent and you can still play.
                </p>
                <p >
                  Swing Golf checks for a new version when you open the app or
                  return to it. It sends the app ID and the country code of your
                  App Store to Apple's App Store lookup address
                  (itunes.apple.com), and your IP address may be passed to Apple
                  in the process. Your nickname and game records are not included
                  in this request.
                </p>
                <p >
                  When you share a challenge link with a friend from Swing Golf's
                  results screen, the link address itself contains your in-game
                  nickname (if you have one), the course and game mode, your total
                  strokes and time, and the wind and shot records for each hole
                  (when each shot was hit, the ball's position and direction, the
                  type of shot, speed, launch angle and spin). The link is not
                  encrypted, so anyone who receives it, or has it forwarded to
                  them, can see this information. The record is only in the part
                  of the address after the #, so opening the link does not send it
                  to the letspets website server; the web page or the game reads
                  it on the device of the person who opens it. Sharing happens
                  only when you choose it yourself, and the messenger or other
                  service you use to send the link receives the whole link.
                </p>
              </section>

              <section>
                <h2 >
                  3. Access to sensitive permissions: microphone and motion sensors
                </h2>
                <p >
                  Lonely Candle uses the following permissions for the
                  interaction of blowing out the candle with your breath, and
                  Swing Golf uses them to read a swing in which you actually
                  swing the device. In every case, input values are used
                  immediately for calculation on the device and then discarded;
                  they are not stored or sent outside the device.
                </p>
                <div >
                  <div >
                    <h3 >
                      Microphone (Android RECORD_AUDIO)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Judges the strength of your breath to make the flame
                        flicker or go out.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Reads only the real-time volume (RMS) of the microphone
                        input and converts it into a wind-strength value. It does
                        not perform speech recognition and cannot tell what you
                        are saying.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Does not create recording files, does not store audio on
                        the device, and does not send it outside the device.
                      </li>
                      <li>
                        <strong >If you decline</strong>:
                        The app works normally without the microphone permission;
                        only the blow-out feature does not work. You can also put
                        out the candle by tapping the wick on the screen.
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Motion sensors (gyroscope, accelerometer, gravity)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        In Lonely Candle, tilting the device makes the flame sway
                        in the direction of gravity. Swing Golf reads the
                        strength of your arm swing and uses it as the power for
                        hitting the ball.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Only the current tilt and acceleration values are used
                        for that frame's on-screen rendering and power
                        calculation. On both Android and iOS, motion sensors do
                        not require a separate permission.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Sensor values themselves are not stored or transmitted.
                        Only Swing Golf's swing sensitivity settings and
                        calibration values remain on the device (see Section 4
                        below).
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Reading and deleting from the photo library (Moa, iOS photo access permission)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Organizes the screenshots piled up in your library into
                        folders and tags by content.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Reads only images that iOS marks as screenshots. It does
                        not read regular photos, Live Photos or screen
                        recordings. Text recognition and image analysis are
                        completed on the iPhone using the model included in the
                        app and iOS's on-device features.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Does not copy original photos and does not touch albums in
                        the Photos app. Images and recognized text are not sent outside the device.
                        Originals stored only in iCloud are downloaded from your iCloud
                        Photos, when they are organized or when you open them, only if you
                        turn on ‘Also organize and view screenshots stored only in iCloud’,
                        which is off by default. Originals are deleted only when you
                        choose ‘Also delete original’ and allow it in the iOS
                        confirmation dialog, and deleted originals are moved to
                        ‘Recently Deleted’ in the Photos app. ‘Remove from Moa
                        only’ removes the item only from the list in the app and
                        leaves the original as it is.
                      </li>
                      <li>
                        <strong >If you decline</strong>:
                        The app still opens without the permission, and you can
                        explore its features with sample screens. If you allow
                        only some photos, it organizes only the screenshots you
                        allowed.
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Camera (Cloud Minesweeper, iOS · Android camera permission)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Takes a photo of the sky and builds a Minesweeper board
                        from the shapes of the clouds in the photo.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Reading the cloud areas in the photo is completed on the
                        phone using the model included in the app. It does not
                        read the photo library and does not save the photos it
                        takes to the library.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Photos and reading results are not sent outside the
                        device. After the board is built, the app attempts to
                        delete the temporary capture file. If the app terminates
                        abnormally, the temporary file may remain; in that case
                        it is removed when you delete the app.
                      </li>
                      <li>
                        <strong >If you decline</strong>:
                        You cannot build a board by taking a photo. From the
                        permission notice you can go to the system app settings
                        and allow it again.
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Device orientation (Cloud Minesweeper, rotation sensor)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Places the clouds you have collected in the sky in the
                        direction the phone is facing, so you can find them
                        again.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Only the orientation values calculated by the operating
                        system are used to draw the screen. No separate
                        permission is required.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Sensor values themselves are not stored or transmitted.
                        Only the direction in which a cloud was hung remains in
                        the collection on the device (see Section 4 below).
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Camera (Glass Camera, iOS camera permission)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Shows the scene in front of you through patterned glass,
                        and takes photos and videos exactly as they appear on the
                        screen.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        The glass refraction calculation is completed on the
                        iPhone's GPU every frame. Video frames are not sent
                        outside the app, and faces or objects are not
                        recognized.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Preview frames that are not captured are not stored. Only
                        captured results are handled as described in the photo
                        library item below. If you decline the camera
                        permission, you can see the effect on sample photos
                        included in the app.
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Microphone (Glass Camera, iOS microphone permission)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Records the surrounding sound along with the video when
                        you record a video.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Recorded sound goes straight into the video file. Speech
                        is not recognized or analyzed.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        It remains only inside the finished video file and is not
                        sent outside the device. If you decline the permission,
                        videos are recorded without sound.
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Saving to the photo library (Glass Camera, iOS add-photos permission)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Saves the photos and videos you take to your photo
                        library.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        Uses only the add permission and does not read the
                        library. When you load a photo yourself to see the
                        effect, the operating system's photo picker is used, so
                        the app does not access your whole library.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        The app saves results only on your device and does not send
                        them to a server. A copy also stays in the app, so even if
                        saving to the library fails you can see the latest result
                        on the recent capture screen (Section 4 below).
                      </li>
                    </ul>
                  </div>
                  <div >
                    <h3 >
                      Camera (letspets: Games for Dogs, iOS camera permission, optional)
                    </h3>
                    <ul >
                      <li>
                        <strong >Purpose</strong>:
                        Only when the "Photo at catch" setting is turned on,
                        takes a front-camera photo of your dog at the moment it
                        catches a creature.
                      </li>
                      <li>
                        <strong >How it is processed</strong>:
                        If the setting is off, the camera is not used. The app
                        does not read the photo library or save to it.
                      </li>
                      <li>
                        <strong >Storage and transmission</strong>:
                        Photos are saved only in the in-app album on your device
                        and are never sent off the device. They disappear when
                        you delete the app.
                      </li>
                      <li>
                        <strong >If you decline</strong>:
                        Only the photo feature stops working; play continues as
                        usual.
                      </li>
                    </ul>
                  </div>
                </div>
                <p >
                  Garden Eel Cove does not use sensitive permissions such as the
                  microphone, camera or location. The mouse cursor position is
                  referenced only as screen coordinates to decide whether the
                  eels should flee, and it is not recorded.
                </p>
              </section>

              <section>
                <h2 >4. Information stored on the device</h2>
                <ul >
                  <li>
                    <strong >Garden Eel Cove</strong>:
                    The number of eels caught and the number of feedings exist
                    only in memory while the app is running and disappear when
                    you quit the app. No separate save file is created.
                  </li>
                  <li>
                    <strong >
                      Garden Eel Cove (Windows only)
                    </strong>:
                    Writes a single internal state value, used to decide
                    whether clicks pass through the window, to a file in the app
                    data folder. It is not information that can identify you.
                  </li>
                  <li>
                    <strong >Lonely Candle</strong>:
                    Records the actual number of times the candle has been put
                    out and the state of the ad display interval in the app's
                    storage area. These values are used only on the device and do
                    not identify you. They are removed when you delete the app.
                  </li>
                  <li>
                    <strong >Moa</strong>: Records the text
                    recognized in screenshots, the automatically assigned
                    categories and tags, and the titles, folders and favorites you
                    have edited, only in the app's storage area on the iPhone.
                    This file is excluded from iCloud backup and disappears when
                    you delete the app. Original photos are deleted only when you
                    choose to delete them yourself. Your choice in the ad consent
                    form is also stored on the device and is passed to Google with
                    ad requests.
                  </li>
                  <li>
                    <strong >Cloud Minesweeper</strong>:
                    Records the shapes and difficulty of completed cloud pieces,
                    success records, and the direction and distance at which they
                    were hung, only in the app's storage area on the phone. The
                    last state, used to restore a board in progress, also remains
                    in the same area. It is not information that can identify
                    you, and it disappears when you delete the app. Depending on
                    operating system settings, this file may be included in
                    device backups.
                  </li>
                  <li>
                    <strong >Glass Camera</strong>:
                    Records the chosen glass pattern and dial values (cell size,
                    curvature, thickness, etc.) only in the app's storage area on
                    the iPhone. Photos and videos you take are added to the photo
                    library and also stay in the app's storage area; they are not
                    deleted automatically once saving to the library is complete.
                    Photo files also record processing details such as the glass
                    values and field of view used. The ad SDK may store
                    information needed to serve ads on the device and, from
                    version 1.0.3, the choices you make in the ad consent form.
                    Deleting the app removes the settings, photos and videos in
                    the app's storage area; what was saved to the photo library
                    remains. Depending on your operating system settings, files in
                    the app's storage area may be included in device backups.
                  </li>
                  <li>
                    <strong >letspets: Games for Dogs</strong>:
                    Records the settings the guardian chose, the collection of
                    creatures met and when each was first met, the play log, and
                    photos taken with "Photo at catch", only in the app's
                    storage area on the device. It is not information that can
                    identify you, and it disappears when you delete the app.
                  </li>
                  <li>
                    <strong >Swing Golf</strong>: Records
                    your in-game nickname, best records per course and per hole
                    (strokes and time), the ghost (the shot records of a round to
                    replay, with your nickname at the time), daily challenge
                    results by date and your streak, swing and putter sensitivity
                    settings, the maximum swing value registered through
                    calibration, settings such as game mode, course and language,
                    and the number of rounds finished and the app version in which
                    a rating was requested, in the app's storage area on the
                    device. When it finds a new version that you need to update
                    to, it also stores the app information received from Apple.
                    The nickname may contain a name you entered or your Game
                    Center nickname; the other values are not information that can
                    identify you. This information stored on the device disappears
                    when you delete the app. What leaves the device through
                    leaderboards and challenge links is described in Section 2
                    above, and its deletion in Section 7 below.
                  </li>
                </ul>
              </section>

              <section>
                <h2 >5. Provision to third parties and ad consent</h2>
                <p >
                  letspets does not directly sell user information or provide it
                  to advertisers. Moa, Lonely Candle, Swing Golf, Cloud
                  Minesweeper and Glass Camera (since version 1.0.2) serve ads through the Google Mobile Ads SDK, and Google may
                  process the information in Section 2 above under its own
                  privacy policy. You can find how Google processes it in the{" "}
                  <a

                    href="https://policies.google.com/privacy"
                  >
                    Google Privacy Policy
                  </a>
                  .
                </p>
                <p >
                  In regions where it is required, Lonely Candle, Swing Golf and
                  Cloud Minesweeper request
                  ad-related consent through the Google User Messaging Platform
                  (UMP), and they do not start ad requests if the consent status
                  cannot be confirmed or if consent is required but has not been
                  completed. Information about consent choices and how to
                  withdraw them is shown on the consent screen provided by
                  Google.
                </p>
                <p >
                  When you open Moa, it uses Google UMP to check whether ad
                  consent is required where you are, which sends app identifiers
                  and device information to Google. Where it is required, such as
                  the European Economic Area, the UK and Switzerland, Moa shows
                  Google's consent form and requests no ads until you answer. You
                  can change or withdraw your choice at any time under Privacy
                  options in Moa's Settings. The form also lists personalized
                  advertising as a purpose, but whatever you choose, Moa requests
                  only non-personalized ads and every other feature works the
                  same. Moa does not present the App Tracking Transparency prompt.
                </p>
                <p >
                  From version 1.0.3, when you open Glass Camera, it uses Google UMP
                  to check whether ad consent is required where you are, which sends
                  app identifiers and device information to Google. Where it is
                  required, such as the European Economic Area, the UK and
                  Switzerland, it first shows Google's consent form and requests no
                  ads until you answer. Ads may still appear if you do not
                  consent. If the consent status cannot be confirmed,
                  it requests no ads until you open the app again, and the camera
                  keeps working. Where consent is required, you can change or
                  withdraw your choice under Ad privacy options on the app's
                  information screen. The App Tracking Transparency prompt comes
                  after this check. Version 1.0.2 has neither this check nor the
                  consent form.
                </p>
                <ul >
                  <li>
                    <strong >GitHub</strong>: Installation
                    files are distributed through GitHub Releases. Access logs
                    when files are downloaded are processed by GitHub.
                  </li>
                  <li>
                    <strong >Apple App Store</strong>:
                    Swing Golf, Moa, Cloud Minesweeper, Glass Camera, letspets:
                    Games for Dogs and Lonely Candle for iOS are distributed
                    through the App Store.
                    Installation and purchase history and device information are
                    processed by Apple, and the developer can see only the
                    aggregated statistics Apple provides.
                  </li>
                  <li>
                    <strong >Apple Game Center</strong>:
                    Used for sign-in and leaderboards in Swing Golf. Apple
                    processes the scores sent to Game Center and your nickname;
                    see Apple's{" "}
                    <a href="https://www.apple.com/legal/privacy/data/en/game-center/">
                      Game Center &amp; Privacy
                    </a>{" "}
                    page for how it does so.
                  </li>
                  <li>
                    <strong >Google Play</strong>:
                    Android apps are distributed through Google Play.
                    Installation history and device information are processed by
                    Google, and the developer can see only the aggregated
                    statistics Google provides.
                  </li>
                  <li>
                    <strong >Google Fonts</strong>: This
                    website loads an icon font from Google Fonts to display
                    icons. In this process, visitors' IP addresses and browser
                    information may be passed to Google. Body text fonts are
                    served by the site itself, so no additional requests occur.
                  </li>
                </ul>
              </section>

              <section>
                <h2 >6. Website usage information</h2>
                <p >
                  This website does not use cookies, does not write data to
                  browser storage, and has no visitor analytics tools installed.
                  It does not identify or track visitors.
                </p>
                <p >
                  This website is provided through the hosting service of Vercel
                  Inc. Standard access logs needed to operate the service
                  (request time, IP address, etc.) are processed by Vercel, and
                  this part follows{" "}
                  <a

                    href="https://vercel.com/legal/privacy-policy"
                  >
                    Vercel's Privacy Policy
                  </a>
                  . letspets does not access these logs to analyze visitors.
                </p>
              </section>

              <section>
                <h2 >
                  7. Data retention period and deletion
                </h2>
                <ul >
                  <li>
                    letspets does not store user data such as accounts or
                    contacts on its own servers. However, retention and deletion
                    of the information Google processes in the course of serving
                    ads in Moa, Lonely Candle, Swing Golf, Cloud Minesweeper
                    and Glass Camera follow
                    Google's Privacy Policy.
                  </li>
                  <li>
                    Microphone and sensor input is used and discarded as soon as
                    the screen is drawn, and is not kept anywhere. The exception is
                    sound recorded with a Glass Camera video, which stays inside
                    that video file.
                  </li>
                  <li>
                    Information that remains on the device (Section 4 above) is
                    removed when you delete the app. The Windows state file is
                    deleted when you clear the app data folder.
                  </li>
                  <li>
                    Scores that Swing Golf sent to Game Center leaderboards are
                    stored by Apple, not on the device, so deleting the app does
                    not remove them, and the game has no feature to delete them.
                    Their retention and deletion follow Apple's policies.
                  </li>
                  <li>
                    A Swing Golf challenge link you have already sent carries the
                    record in the link itself. Changing your nickname or deleting
                    the app does not change or remove it, and letspets cannot take
                    it back.
                  </li>
                </ul>
              </section>

              <section>
                <h2 >8. Secure data handling</h2>
                <p >
                  letspets does not store account or contact information on its
                  own servers. Ad requests in Moa, Lonely Candle, Swing Golf,
                  Cloud Minesweeper and Glass Camera are handled through the Google Mobile Ads SDK with
                  TLS applied, and the security of the ad information Google
                  processes follows Google's policies and technical safeguards.
                </p>
                <p >
                  There is something to disclose about the installation files.
                  The current macOS build is self-signed (ad hoc) and the Windows
                  build is not code-signed, so a Gatekeeper or SmartScreen
                  warning appears during installation. When downloading files,
                  we recommend getting them only from the GitHub Releases
                  location above.
                </p>
              </section>

              <section>
                <h2 >9. Children's personal information</h2>
                <p >
                  letspets does not ask for or store age. However, the ad SDK in
                  Moa, Lonely Candle, Swing Golf, Cloud Minesweeper and Glass
                  Camera may process the
                  information listed in Section 2 above. Parents and guardians
                  can send questions about their child's use of the apps and
                  ad-related choices to the contact below.
                </p>
              </section>

              <section>
                <h2 >10. Changes to this policy</h2>
                <p >
                  If this policy changes, the revisions and the effective date
                  will be posted on this page. If the way data is processed
                  changes substantially, the changes will be announced before
                  the effective date.
                </p>
              </section>

              <section>
                <h2 >11. Contact</h2>
                <p >
                  For questions about this policy or the processing of personal
                  information, send an email to the address below and it will be
                  reviewed. Technical matters can also be left as a GitHub
                  issue.
                </p>
                <div >
                  <p >
                    Developer: 4sizn (letspets)
                  </p>
                  <a

                    href="mailto:4sizn@naver.com"
                  >
                    <span >mail</span>
                    4sizn@naver.com
                  </a>
                  <a

                    href="https://github.com/4sizn/gardeneel-desktop/issues"
                  >
                    github.com/4sizn/gardeneel-desktop/issues

                  </a>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
