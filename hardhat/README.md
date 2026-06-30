# Privacy-Preserving AI Bounty Judge

This project implements a privacy-preserving bounty judging system on-chain using a Commit-Reveal mechanism alongside Ritual AI Inference.

## Bounty Lifecycle

1. Creation: The bounty owner creates a bounty with a title, a grading rubric, a submissionDeadline, and a revealDeadline while locking the reward funds.
2. Commit Phase: Participants submit a hidden hash (commitment) of their solution before the submissionDeadline. This prevents plagiarism as answers remain hidden on-chain.
3. Reveal Phase: After the submission deadline ends and before the revealDeadline, participants reveal their plaintext answer and a secret salt. The contract verifies the data against the initial commitment.
4. Judging: The owner calls judgeAll() after the reveal phase to batch all revealed answers into a single Ritual LLM inference request.
5. Finalization: The human owner reviews the AI's feedback and manually triggers finalizeWinner() to authorize the prize distribution securely.