use anchor_lang::prelude::*;

declare_id!("HrZy1T8PrhL68qaYeBbxDdrvgVNf3Hx3RY4td3rUx2Uh");

#[program]
pub mod hello_solana {
    use super::*;

    pub fn init_counter(ctx: Context<InitCounter>) -> Result<()> {
        ctx.accounts.counter.count = 0;
        msg!("Counter initialized");
        Ok(())
    }

    pub fn increment_counter(ctx: Context<IncrementCounter>) -> Result<()> {
        ctx.accounts.counter.count += 1;
        msg!("Counter incremented");
        Ok(())
    }

    pub fn get_count(ctx: Context<GetCount>) -> Result<()> {
        msg!("Current Count {}", ctx.accounts.counter.count);
        Ok(())
    }
}

#[account]
pub struct Counter {
    pub count: u64
}

#[derive(Accounts)]
pub struct InitCounter<'info> {
    #[account(init, payer=user, space = 8 + 8)]
    pub counter: Account<'info, Counter>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct IncrementCounter<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
    pub user: Signer<'info>,
}

#[derive(Accounts)]
pub struct GetCount<'info> {
    pub counter: Account<'info, Counter>,
    pub user: Signer<'info>
}