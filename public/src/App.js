import { useEffect,useState } from 'react';
import { ethers} from 'ethers'

function App() {
 const [wallet,setWallet]=useState(0)
 const provider = new ethers.providers.Web3Provider(window.ethereum)
 const signer = provider.getSigner()
 useEffect(()=>{
 const connectWallet= async () =>{
  await provider.send("eth_requestAccounts", []);
}
connectWallet().catch(console.error)


const getData = async()=>{
  const balance= await provider.gerBalance("ethers.eth")
  const res=ethers.utils.formatEther(balance)
  setWallet(res)
}
getData().catch(console.error)
})


  return (
   <div>
    <h1>Balance:{wallet}</h1>
   </div>
  );
}

export default App;
