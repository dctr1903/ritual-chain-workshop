# Architectural Design Note: Commit-Reveal vs. TEE-based Encryption

## Commit-Reveal Mechanism (Implemented)
- How it works: Uses cryptographic hashing (keccak256) to securely anchor a user's choice/answer on-chain without revealing the actual payload until a specified time phase.
- Pros: Fully decentralized, relies on basic cryptographic primitives, cost-efficient, and requires no trusted hardware assumptions.
- Cons: Requires two separate on-chain transactions from the user (Commit Tx and Reveal Tx). If a user forgets to reveal, their submission is lost.

## TEE-based Encryption (Alternative)
- How it works: Users encrypt their answers using a public key tied to a Trusted Execution Environment (TEE) like Intel SGX. The data remains encrypted on the public ledger and is only decrypted inside the isolated hardware enclave during the evaluation phase.
- Pros: Single transaction experience for the end-user (no separate reveal step needed). Complete data privacy during the entire lifecycle.
- Cons: Introduces hardware centralization risks and vendor lock-in. Enclaves can suffer from side-channel vulnerabilities, requiring complex key management systems.