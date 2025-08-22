import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { HelloSolana } from "../target/types/hello_solana";
import { Keypair } from "@solana/web3.js";

describe("hello_solana", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.HelloSolana as Program<HelloSolana>;

  // Generate a new keypair for the counter account
  const counter = Keypair.generate();

  it("Initializes the counter", async () => {
    await program.methods
      .initCounter()
      .accounts({
        counter: counter.publicKey,
        user: provider.wallet.publicKey,
      })
      .signers([counter])
      .rpc();

    // Fetch the account and check the value
    const account = await program.account.counter.fetch(counter.publicKey);
    console.log("Counter value:", account.count.toString());
    // Optionally, assert
    // assert.equal(account.count.toNumber(), 0);
  });

  it("Increments the counter", async () => {
    await program.methods
      .incrementCounter()
      .accounts({
        counter: counter.publicKey,
        user: provider.wallet.publicKey,
      })
      .rpc();

    const account = await program.account.counter.fetch(counter.publicKey);
    console.log("Counter value after increment:", account.count.toString());
    // Optionally, assert
    // assert.equal(account.count.toNumber(), 1);
  });

  it("Gets the count (logs it)", async () => {
    await program.methods
      .getCount()
      .accounts({
        counter: counter.publicKey,
        user: provider.wallet.publicKey,
      })
      .rpc();
    // The value is logged on-chain, but you can fetch and check as above if needed
  });
});
