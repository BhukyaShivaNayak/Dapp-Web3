import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  LAMPORTS_PER_SOL,
  Transaction,
  SystemProgram,
  PublicKey,
} from "@solana/web3.js";
export function SendTokens() {
  const { connection } = useConnection();
  const wallet = useWallet();
  const sendTokensFunc = async () => {
   

    // Get public key of connected wallet
    const publicKey = wallet.publicKey;

    // Get values from input fields

    const tokensValue = document.getElementById("tokens").value;
    const receiverAddress = document.getElementById("receiver").value;

    // Create transaction

    const transaction = new Transaction();
    // Add transfer instruction to transaction
    transaction.add(
      SystemProgram.transfer({
        fromPubkey: publicKey,
        toPubkey: new PublicKey(receiverAddress),
        lamports: tokensValue * LAMPORTS_PER_SOL,
      })
    );
    // Send transaction
    await wallet.sendTransaction(transaction, connection);

    alert("Tokens sent successfully");
  };
  return (
    <div>
      <input type="text" id="tokens" placeholder="no. of tokens" />
      <input type="text" id="receiver" placeholder="receiver address" />
      <button onClick={sendTokensFunc}>Send Tokens</button>
    </div>
  );
}
