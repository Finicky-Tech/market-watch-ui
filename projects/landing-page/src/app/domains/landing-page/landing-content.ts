export const HOW_IT_WORKS_STEPS = [
  {
    title: 'Fill your bucket.',
    description:
      'Add the food items you usually buy.',
  },
  {
    title: 'Make a market list.',
    description: 'Choose items from your bucket and set how much you expect to pay for each item.',
  },
  {
    title: 'Go to the market.',
    description: 'Use your list to shop, and check items off your list as you buy.',
  },
  {
    title: 'Confirm what you paid.',
    description:
      'For each item you buy, enter the price the seller quoted for you. Your confirmation helps keep your prices up to date.',
  },
] as const;

export const FEATURES = [
  {
    id: 'feature-bucket',
    title: 'Your personal bucket',
    description:
      'Keep the food items you buy most often in one place. Adding an item is quick and simple. You choose the unit and the quantity later, when you plan each trip.',
  },
  {
    id: 'feature-market-list',
    title: 'Market lists for every trip',
    description:
      'Build a list from your bucket. See the total you expect to spend, and watch your confirmed spend total grow as you buy. Plan special recipe lists or lists for events like birthdays, Christmas, Easter etc.',
  },
  {
    id: 'feature-local-units',
    title: 'Prices in the units you know',
    description:
      'See prices per mudu, cup, basket and the other local units used at the market.',
  },
  {
    id: 'feature-crowd-prices',
    title: 'Prices from households like yours',
    description:
      'See what other households paid for the same items in your state. Prices are grouped by ward, local government area (LGA) and state.',
  },
] as const;

export const PRICE_TRUST_POINTS = [
  {
    title: 'Real purchases.',
    description: 'Every price starts with a household confirming what it paid.',
  },
  {
    title: 'Clear estimate labels.',
    description:
      'Prices carry an "estimate" label, so you always know when a figure is a guide and not a fixed price.',
  },
  {
    title: 'Prices stay as recorded.',
    description:
      'We keep each price as it was entered, and we do not quietly change it later.',
  },
] as const;

export const FREQUENTLY_ASKED_QUESTIONS = [
  {
    question: 'What is Market Watch?',
    answer:
      'Market Watch is a food expense tracker for Nigerian households. It allows users plan and organise their market shopping trips as well as monitor prices for food they buy regularly.',
  },
  {
    question: 'Is Market Watch free?',
    answer:
      'Yes. You can create an account and use Market Watch for free. Paid plans are coming soon and will add extra features, such as multiple addresses and visibility into food prices from other states.',
  },
  {
    question: 'What are price confirmations?',
    answer:
      'A price confirmation is a point in time record of price paid for a food item, in a specified quantity at a designated shopping location. Confirmations are how Market Watch learns what food really costs, market by market.',
  },
  {
    question: 'Do I need to be at the market to confirm a price?',
    answer: 'No. You can confirm a price after you get home.',
  },
  {
    question: 'What units does Market Watch use?',
    answer:
      'Market Watch shows prices in local units first, such as mudu, paint and basket. It also shows standard units, such as kilograms and litres, with conversion factors.',
  },
  {
    question: 'Which prices will I see?',
    answer:
      'You will see crowd prices for the state of your home address, grouped by ward, local government area and state.',
  },
  {
    question: 'Do I need to download an app?',
    answer:
      "No. Market Watch is a web app. Open it in your phone's browser and create your free account.",
  },
] as const;

export const LAST_UPDATED = {
  display: '11 December 2026',
  iso: '2026-12-11',
} as const;
