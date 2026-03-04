import {ConnectionProvider  , WalletProvider} from "@solana/wallet-adapter-react"
import {   WalletDisconnectButton , WalletModalProvider, WalletMultiButton} from '@solana/wallet-adapter-react-ui'
import "@solana/wallet-adapter-react-ui/styles.css"
import Airdrop from "./Airdrop"

function App () {
  return (
    <ConnectionProvider endpoint="https://api.devnet.solana.com">
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton></WalletMultiButton>
          <WalletDisconnectButton></WalletDisconnectButton>
          <div>
             Hello JI
          </div>
          <Airdrop />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
      
  )
}

export default App








