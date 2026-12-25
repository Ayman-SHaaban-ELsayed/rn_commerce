my notes:
shared prefs: npm install @react-native-async-storage/async-storage
https://www.npmjs.com/package/@react-native-async-storage/async-storage?activeTab=readme

react native toast message:  https://github.com/calintamas/react-native-toast-message/blob/main/docs/quick-start.md
flutter_redux: https://pub.dev/documentation/flutter_redux/latest/
react_native : https://redux.js.org/introduction/getting-started
npm install @reduxjs/toolkit react-redux

============================
how to assets from path root not relative paths in react native?

1.

npm install --save-dev babel-plugin-module-resolver

2. Update babel.config.js

Add the module-resolver plugin to map an alias (like @assets or @) to your root folder:
javascript
module.exports = {
presets: ['module:@react-native/babel-preset'], // or 'babel-preset-expo' if using Expo  :
plugins: [
[
'module-resolver',
{
root: ['./'],
alias: {
'@assets': './src/assets', // Adjust to match your actual assets path
'@': './src',
},
},
],
],
};

3. tsconfig.json:
   ,
   "compilerOptions": {
   "baseUrl": ".",
   "paths": {
   "@assets/*": [
   "src/assets/*"
   ],
   "@/*": [
   "src/*"
   ]
   }
   }
4. بعد حفظ الملف، أوقف السيرفر (Metro) وأعد تشغيله مع مسح الكاش ليتم تطبيق التعديل:
npx react-native start --reset-cache

   =================
   api client: axios:
   https://www.npmjs.com/package/react-native-axios

==========================
navigation:
npm install @react-navigation/native react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
===========================================

adb kill-server

adb devices

npx react-native run-android

npx react-native run-android --device emulator-5554

adb disconnect 127.0.0.1:7555

adb connect 127.0.0.1:7555

adb -s emulator-5554 reverse tcp:8082 tcp:8082

تحديد المنفذ
8082
داخل التطبيق على المحاكي:
افتح قائمة التطوير داخل التطبيق على المحاكي (بالضغط على R مرتين أو عبر قائمة المحاكي)، ثم اختر
Settings
ثم
Debug server host & port for device،
واكتب
:localhost:8082

التحقق: بعد حفظ العنوان، أعد تحميل التطبيق بالضغط على r في نافذة
Metro
أو باختيار Reload من قائمة التطوير.
===============================================
//مشكلة طول المسار
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1
-PropertyType DWORD -Force
+وضع ملفات الcmake اللى فيها المشكلة فملف مؤقت خارجة عن طريق:
توجيه مخرجات CMake (.cxx) إلى مسار قصير:
افتح ملف android\app\build.gradle وأضف إعداد externalNativeBuild داخل كتلة android لوضع ملفات CMake المؤقتة في مسار قصير
مثل F:\cxx:

android {
...
externalNativeBuild {
cmake {
buildStagingDirectory file("F:/tempCmakeForReact")
}
}
}
تنظيف المجلدات المؤقتة وإعادة التشغيل:
احذف مجلد android\app\.cxx القديم من داخل المشروع،
Clear Metro bundler cache (recommended)
npm start -- --reset-cache
===========================================

# للمشاريع العامة من الكونسول:

> نفذ الامر:
> npm install --save-dev @types/node
> ثم
> من ملف tsconfig.json زود داخل compilerOptions:
> {
> "compilerOptions": {
> "types": ["node"]
> }
> }
> ===============================
> This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [
> `@react-native-community/cli`](https://github.com/react-native-community/cli).
> =======================================

# Getting Started

> **Note**: Make sure you have completed
> the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the
following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native
deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please
visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your
connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update
and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>
  Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out
  the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out
  the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see
the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your
  environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for
  React Native.
