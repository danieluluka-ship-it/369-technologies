
import { ModuleId, ModuleContent } from './types';

export const MODULES: ModuleContent[] = [
  {
    id: ModuleId.FUNDAMENTALS,
    title: "Forex Basics",
    icon: "fa-chart-line",
    description: "The fast track to understanding how the world's money moves.",
    content: `Forex is simply the trading of currencies. It's the world's most active market, operating 24 hours a day.

    **Core Concepts:**
    • **Currency Pairs:** Currencies are traded in pairs (e.g., EUR/USD). You buy one while selling the other.
    • **The Spread:** The difference between the buy and sell price—that's the broker's fee.
    • **Leverage:** Using a small amount of money to control a much larger position. It amplifies both wins and losses.`,
    keyTakeaways: ["Pairs are Base vs Quote", "Spreads are your cost", "Leverage is high-risk power"],
    quiz: [
      {
        question: "In the EUR/USD pair, which one is the Base currency?",
        options: ["EUR", "USD", "Both", "Neither"],
        correctIndex: 0
      }
    ]
  },
  {
    id: ModuleId.ETHICS,
    title: "The Ethical Trader",
    icon: "fa-scale-balanced",
    description: "Build a career on integrity, not shortcuts.",
    content: `Survival in Forex depends on your reputation and honesty. Ethical trading is about long-term sustainability.

    **Key Principles:**
    • **Transparency:** Be honest about your results. Real traders have losing streaks.
    • **No Shortcuts:** 'Get rich quick' schemes are usually traps.
    • **Social Responsibility:** Don't promote risky behavior to others.`,
    keyTakeaways: ["Avoid signal scams", "Accept losses honestly", "Continuous learning"],
    quiz: [
      {
        question: "What is a major red flag in a trading service?",
        options: ["Showing losing trades", "Guaranteed 100% monthly profit", "Educational content", "Regulated status"],
        correctIndex: 1
      }
    ]
  },
  {
    id: ModuleId.RISK_MANAGEMENT,
    title: "Defense First",
    icon: "fa-shield-halved",
    description: "Stop-losses and position sizing: Your trading bulletproof vest.",
    content: `You can't win if you run out of money. Risk management is about staying in the game.

    **The Rules:**
    • **The 1% Rule:** Never risk more than 1% of your account on a single trade.
    • **Stop Loss:** Your safety net. It automatically closes a trade at a set price to prevent bigger losses.
    • **Risk-to-Reward:** Always aim for a reward that is at least twice your risk.`,
    keyTakeaways: ["Set a Stop Loss every time", "Size your trades correctly", "Protect your capital"],
    quiz: [
      {
        question: "If you have $10,000, how much should you risk on one trade according to the 1% rule?",
        options: ["$1,000", "$100", "$10", "$500"],
        correctIndex: 1
      }
    ]
  },
  {
    id: ModuleId.PSYCHOLOGY,
    title: "Mastering the Mind",
    icon: "fa-brain",
    description: "Control your emotions before they control your bank account.",
    content: `Trading is 90% psychology. Your mind will try to sabotage your plan.

    **Emotional Enemies:**
    • **FOMO:** Buying because you're afraid of missing a move.
    • **Revenge Trading:** Trying to 'win back' money immediately after a loss.
    • **Euphoria:** Getting reckless after a big win.`,
    keyTakeaways: ["Stick to the plan", "Trade when calm", "Journal your feelings"],
    quiz: [
      {
        question: "What is 'Revenge Trading'?",
        options: ["Trading with a friend", "Trading to get back at the market after a loss", "Trading on holidays", "Using a robot"],
        correctIndex: 1
      }
    ]
  },
  {
    id: ModuleId.FUND_MANAGEMENT,
    title: "Growing the Vault",
    icon: "fa-vault",
    description: "Managing your funds for multi-year success.",
    content: `Trading is a business. Treat your capital like inventory.

    **Management Pillars:**
    • **Compounding:** Let your small gains build into large ones over time.
    • **Withdrawals:** Regularly take some profit out. It makes the gains feel real.
    • **Diversification:** Don't put your entire bankroll on one currency or one strategy.`,
    keyTakeaways: ["Patience is profit", "Pay yourself regularly", "Don't over-leverage"],
    quiz: [
      {
        question: "Why should you withdraw profits regularly?",
        options: ["To spend it all", "To realize gains and stay grounded", "Because the broker might steal it", "To pay for signals"],
        correctIndex: 1
      }
    ]
  }
];
