# Arc Gift dApp

Arc Gift dApp is a lightweight concept for sending gift messages through an Arc
Network themed web experience.

## Goal

The project is intended to become a simple dApp where users can connect a
wallet, create a gift note, choose a visual style, and share the gift with
another wallet address.

## Planned Features

- Wallet connection
- Gift message composer
- Recipient address input
- Transaction status display
- Gift history

## Suggested Stack

- React or Vite for the frontend
- TypeScript for UI code
- Tailwind CSS for styling
- ethers or viem for wallet interaction

## Run Locally

This project is a dependency-free static web app.

```bash
python -m http.server 4188
```

Open:

```text
http://127.0.0.1:4188/
```

## Current Status

The current version includes a local gift composer, wallet address validation,
gift style selection, and local browser history. A future version can connect
the flow to a smart contract or wallet transaction.
