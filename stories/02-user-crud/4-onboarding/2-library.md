# Library for the guided tour

Platform: **React Native with Expo Go** (decided by Sara on 18/12/2026, a deviation from the statement's "keep the platform you chose"). Facts checked on 18/12/2026 from the npm registry and the projects' documentation.

## Comparison

| | react-native-spotlight-tour 4.0.0 | guideway 0.4.1 |
| --- | --- | --- |
| Link | https://www.npmjs.com/package/react-native-spotlight-tour · https://stackbuilders.github.io/react-native-spotlight-tour/ | https://www.npmjs.com/package/guideway · https://guideway.dev |
| Does it work on my platform? | Yes. React Native library with a `react-native` entry point; works in Expo Go. | Yes. Description explicitly says React Native and Expo, Fabric-first. |
| Licence. Could a company use it in a paid product? | MIT. Yes. | MIT. Yes. |
| Latest version and its date | 4.0.0, latest on npm at the check. | 0.4.1, latest on npm at the check. |
| Signs of activity | Maintained by Stack Builders, semantic-release, Vitest and TypeDoc in the repo; dev dependencies use React 19.1 and React Native 0.80. | Single maintainer, Jest and TypeScript; dev dependencies use React 19 and React Native 0.81. |
| Compatible with my version of React/Expo? | peerDependencies: react >=16.8, react-native >=0.50, react-native-svg >=12.1. Exposes `src/main.ts` for React Native. | peerDependencies: react and react-native any, react-native-svg >=14, react-native-reanimated >=3. Needs Reanimated. |
| Other packages it needs | react-fast-compare, @floating-ui/react-native, react-native-responsive-dimensions and the peer react-native-svg. | react-native-svg and react-native-reanimated; Reanimated is an extra native dependency to configure. |
| Accessibility: screen reader, keyboard, text size | Documentation describes a customisable spotlight tour; check accessible labels and `accessible`/`accessibilityLabel` on targets in the test. | Documentation describes coachmarks and tooltips; check screen-reader labels in the test. |
| What I like | Stable 4.0.0, MIT, fewer native peer dependencies, built by a team, ref-based targets fit React Native. | Hook-first API, Expo-first, Reanimated animations. |
| What worries me | Need to install react-native-svg in Expo and verify the tour on a real phone. | Version 0.4.1 is early; Reanimated adds setup and another dependency. |

## My choice

I choose **react-native-spotlight-tour@4.0.0** with **react-native-svg** installed through Expo. The exact command is `npx expo install react-native-spotlight-tour react-native-svg`. Reasons: MIT licence, stable major version, maintained by a team, and no Reanimated dependency. Guideway was the alternative but its 0.4.1 version and Reanimated setup add risk for a single assignment.

Joyride was rejected because it is a web-only React library and cannot run inside Expo Go.

## After using it

TODO (fill in after implementation): what was easy, what was hard, and whether I would choose it again.
