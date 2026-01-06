import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export function RequestAirDrop() {
  const wallet = useWallet();
  const { connection } = useConnection();

  const requestAirDropFunc = () => {
    alert("Airdrop requested");
    const publicKey = wallet.publicKey;

    const amountValue = document.getElementById("amount").value;
    connection.requestAirdrop(publicKey, amountValue * LAMPORTS_PER_SOL);
  };

  return (
    <div>
      <input type="text" id="amount" placeholder="Enter amount" />
      <button onClick={requestAirDropFunc}>Request AirDrop</button>
    </div>
  );
}
