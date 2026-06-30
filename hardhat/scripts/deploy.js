async function main() {
  console.log("Sozlesme Ritual agina deploy ediliyor...");
  
  const AIJudge = await hre.ethers.getContractFactory("AIJudge");
  const contract = await AIJudge.deploy();
  await contract.waitForDeployment();

  const tx = contract.deploymentTransaction();

  console.log("\n--- FORM ICIN GEREKLI BILGILER ---");
  console.log("Deployed Contract Address:", contract.target);
  console.log("Deploy Transaction Hash :", tx.hash);
  console.log("----------------------------------\n");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
