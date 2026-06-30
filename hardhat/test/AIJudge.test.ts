import hre from "hardhat";
import { keccak256, encodePacked, toHex } from "viem";

async function timeTravel(seconds: number) {
  await hre.network.provider.send("evm_increaseTime", [seconds]);
  await hre.network.provider.send("evm_mine");
}

async function main() {
  console.log("🚀 AIJudge Commit-Reveal Odev Testleri Baslatiliyor...\n");

  const viem = (hre as any).viem;
  const [owner, participant1] = await viem.getSigners();
  
  console.log("1. Sozlesme deploy ediliyor...");
  const aiJudge = await viem.deployContract("AIJudge");
  console.log(✅ Sozlesme basariyla deploy edildi: ${aiJudge.address}\n);

  const currentBlock = await hre.viem.getPublicClient().getBlock();
  const now = Number(currentBlock.timestamp);
  
  const submissionDeadline = now + 1000;
  const revealDeadline = now + 2000;
  const bountyId = 1n;

  console.log("2. Yeni bir Gizli Bounty olusturuluyor...");
  await aiJudge.write.createBounty([
    "Gizlilik Odevi Odulu",
    "Dogruluk Kriteri",
    BigInt(submissionDeadline),
    BigInt(revealDeadline)
  ], { value: 100n });
  console.log("✅ Bounty basariyla olusturuldu.\n");

  console.log("3. Katilimci cevabini hash'leyerek yukluyor (Commit Asamasi)...");
  const answer = "Yapay zeka gelecektir.";
  const salt = keccak256(toHex("gizli_kelime"));
  
  const commitment = keccak256(
    encodePacked(
      ["string", "bytes32", "address", "uint256"],
      [answer, salt, participant1.account.address, bountyId]
    )
  );

  await aiJudge.write.submitCommitment([bountyId, commitment], {
    account: participant1.account,
  });
  console.log("✅ Commit basariyla blockchain'e kaydedildi.\n");

  console.log("⏳ Zaman teslimat suresinin sonrasına sariliyor...");
  await timeTravel(1500);

  console.log("4. Katilimci gercek cevabini ve salt kelimesini aciyor (Reveal Asamasi)...");
  const tx = await aiJudge.write.revealAnswer([bountyId, answer, salt], {
    account: participant1.account,
  });
  console.log(🎉 BASARILI: Cevap dogrulandi ve acildi! Tx Hash: ${tx}\n);
  
  console.log("💯 TUM ODEV TEST SENARYOLARI BASARIYLA GECTI!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});