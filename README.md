# MyNaksh — Intelligent Chat (React Native)

Premium astrology chat prototype: AI + human sessions with **gesture-driven micro-interactions**, **Reanimated 4** (New Architecture), and a **production-minded** screen structure.

## Features

| Area | Behavior |
| --- | --- |
| **Swipe-to-reply** | Pan on a bubble → reply affordance → spring back; `runOnJS` sets reply target in React state. |
| **Long-press reactions** | Horizontal emoji bar; emoji anchored to **incoming (left)** vs **outgoing (right)** bubble edge. |
| **AI feedback** | Like / Dislike; on Dislike, reason chips (`Inaccurate`, `Too Vague`, `Too Long`) with layout animation. |
| **End session** | Full-screen blur overlay, 5-star rating, submit disabled until a star is chosen, `Alert` confirmation. |
| **Data** | Initial messages from `src/data/mockMessages.ts` (JSON-shaped mock). |

## Stack

| Package | Version / notes |
| --- | --- |
| React Native | **0.84.1** |
| React | **19.2.3** |
| New Architecture | **On** — `newArchEnabled=true` in `android/gradle.properties` |
| Reanimated | **4.x** (`^4.3.0`) — **New Architecture only** |
| Worklets | **`react-native-worklets`** (`^0.8.1`) — Babel plugin **must be last** in `babel.config.js` |
| Gesture Handler | **^2.28.0** |
| Safe Area | **^5.5.2** |
| Blur | **@react-native-community/blur** |

## Requirements

- **Node** ≥ 18 (RN 0.84 may recommend newer Node; use LTS when possible)
- **Xcode** + **CocoaPods** (iOS)
- **Android SDK** + **JDK 17** (Android)

## Install & run

```bash
yarn install
```

### Android

```bash
yarn android
```

If **`INSTALL_FAILED_VERIFICATION_FAILURE`** appears on an emulator, the project may still compile: `cd android && ./gradlew assembleDebug`. Try a cold boot, another AVD, or a physical device.

### iOS

```bash
cd ios && bundle exec pod install && cd ..
yarn ios
```

### Metro (separate terminal)

```bash
yarn start --reset-cache
```

Use `--reset-cache` after changing Babel (Worklets / Reanimated) or when Metro behaves oddly.

### Quality checks

```bash
yarn typecheck   # TypeScript
yarn lint        # ESLint
yarn test        # Jest (template tests)
```

## Project layout

```text
App.tsx                         # ErrorBoundary + ChatScreen
index.js                        # RNGH import first, then AppRegistry
babel.config.js                 # react-native-worklets/plugin (last)

src/
  components/
    ErrorBoundary.tsx           # Catches render errors (dev logs in __DEV__)
    chat/
      chat-composer/            # Composer + useChatComposer
      message-bubble/           # Gestures, bubble UI, reactions
      rating-overlay/           # End-session rating
      index.ts
  constants/
    chat.ts                     # Emoji set, thresholds, chips
    chatScreen.ts               # Screen copy strings
  data/
    mockMessages.ts
  screens/
    chat/
      ChatScreen.tsx            # FlatList, keyboard, header
      useChatSession.ts         # Messages, reply, reactions, rating
      chatScreen.styles.ts
  types/
    chat.ts
  utils/
    chat.ts                     # formatTime, buildMessageLookup
```

## Architecture notes

### Reanimated 4 + Worklets

- Reanimated **4** targets the **New Architecture** (Fabric). Legacy architecture is not supported for this major line.
- **`react-native-worklets/plugin`** transforms worklet functions; it must be the **last** Babel plugin so it runs after other transforms.

### Gestures & threads

- **UI thread:** `useSharedValue`, `useAnimatedStyle`, `Gesture.Pan` / `LongPress` updates — smooth 60fps drag without React re-rendering per frame.
- **JS thread:** `runOnJS(...)` for `setState` (reply id, which reaction bar is open). Called on **gesture end** or discrete actions, not every frame.

### Performance (chat list)

- **`buildMessageLookup`** — `Map` for O(1) reply-preview resolution per row (avoids repeated `find` over the full array).
- **`FlatList`** — `extraData` for reaction bar visibility, tuned `initialNumToRender` / `windowSize`, `removeClippedSubviews` on Android.
- **`memo(MessageBubble)`** — custom comparator to avoid re-rendering unchanged rows when the composer updates.

### UX polish

- **Reactions** — Column aligned to bubble side; outgoing reactions use **bottom-right** anchor; incoming **bottom-left** (WhatsApp-style grouping).
- **Accessibility** — Labels on primary actions (send, stars, feedback).
- **Error boundary** — Top-level fallback instead of a blank screen on render errors.

## Interview / demo checklist

- [ ] Swipe-to-reply → composer “Replying to…” → Cancel  
- [ ] Long-press → emoji bar → reaction on correct bubble edge  
- [ ] AI message → Dislike → reason chips  
- [ ] End Chat → blur → stars → Submit (blocked until a star is tapped) → Alert  
- [ ] Mention: **why UI vs JS thread**, **Worklets plugin last**, **New Architecture**

## License

Private / assignment use — adjust for your org.
