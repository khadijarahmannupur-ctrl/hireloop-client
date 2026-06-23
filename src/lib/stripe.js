import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    'seeker_pro' : 'price_1TfymDHk6ZqtWkgjfFWDdPun',
    'seeker_premium' : 'price_1TfzVAHk6ZqtWkgjSJVyit2u',
    'recruiter_growth' : 'price_1TfzYVHk6ZqtWkgje63qJPVU',
    'recruiter_enterprise' : 'price_1TfzXOHk6ZqtWkgju1azMVuQ',
}