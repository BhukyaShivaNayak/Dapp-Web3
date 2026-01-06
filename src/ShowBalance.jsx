import { useConnection, useWallet } from "@solana/wallet-adapter-react";

export function ShowBalance() {
  const { connection } = useConnection();
  const wallet = useWallet();

  async function getMeUserBalance() {
    const balance = await connection.getBalance(wallet.publicKey);
    document.getElementById("balance").innerHTML = balance;
  }
  getMeUserBalance();
  return (
    <div>
      SendBalance
      <span id="balance"></span>
    </div>
  );
}
