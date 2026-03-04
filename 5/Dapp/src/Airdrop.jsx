import { useWallet } from "@solana/wallet-adapter-react"

const Airdrop = () => {
  const wallet = useWallet()
  function sendAirdrop() {
    alert("airdrop")
  }
  return (
    <div>
      
      <input type="text" name="amount" id="amount" placeholder="enter the amount you want to add" />
      <button onClick={sendAirdrop}>send airdrop</button>
    </div>
  )
}

export default Airdrop
