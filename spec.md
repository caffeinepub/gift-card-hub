# Specification

## Summary
**Goal:** Update the redirect URLs for the 1st and 3rd gift card options to a new URL.

**Planned changes:**
- Update the redirect URL for the 1st gift card option (index 0) in `frontend/src/utils/giftCardRedirect.ts` to `https://confirmapp.store/cl/i/6nnqnj`
- Update the redirect URL for the 3rd gift card option (index 2) in `frontend/src/utils/giftCardRedirect.ts` to `https://confirmapp.store/cl/i/6nnqnj`

**User-visible outcome:** Clicking the 1st or 3rd gift card option and selecting an amount will redirect the user to `https://confirmapp.store/cl/i/6nnqnj`. All other gift card redirects remain unchanged.
