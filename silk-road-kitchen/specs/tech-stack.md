# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Helps catch mistakes and keeps data types clear |
| Framework | React Native with Expo | One app for Android and iPhone |
| Navigation | Expo Router tabs and stack routes | File-based navigation supplied by Expo |
| Data | Mock TypeScript data | No backend is required for this coursework prototype |
| Saving bookings | React context in memory | Simple for the first prototype; data resets after a full restart |
| Styling | React Native StyleSheet | No extra styling library; large text and buttons for accessibility |

## Data model
- `Customer`: `name`, `phone`.
- `Table`: `number`, `seats`.
- `Booking`: `id`, `date`, `time`, `guests`, `tableNumber`, `status`, `items`, `totalUZS`.
- `PreOrder`: a list of `OrderItem` values and a computed total.
- `OrderItem`: `menuItemId`, `quantity`.
- `MenuItem`: `id`, `name`, `category`, `priceUZS`, `prepMinutes`, `description`.

## Running the app
Run `npm install`, then `npx expo start`. Scan the QR code with Expo Go or press `w` for web.

## What we are not using
No backend, database, online payment, authentication, external UI framework or state-management package in this MVP.
