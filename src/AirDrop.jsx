import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

export function AirDrop() {
  const wallet = useWallet();

  const { connection } = useConnection();

  const [currentBalance, setCurrentBalance] = useState("");

  async function sendRequest() {
    const amount = document.getElementById("publicKey").value;

    await connection.requestAirdrop(wallet.publicKey, amount * 1000000000);
    alert("Airdrop Successful");
    const balance = await connection.getBalance(wallet.publicKey);
    setCurrentBalance(balance / 1000000000);
  }
  return (
    <>
      <input type="text" id="publicKey" placeholder="Amount" />
      <button onClick={sendRequest}>Send AirDrop</button>

      <h1>current balance: {currentBalance}</h1>
    </>
  );
}
