# Live Promotion: Draft Version 8 → Production

## Overview
This document describes the process to promote the already-deployed Draft Version 8 build to the live/production URL without modifying any frontend code.

## Pre-Promotion Checklist
- [ ] Draft Version 8 has been tested and approved
- [ ] All interactive features work as expected (confetti, cake candles, carousel)
- [ ] All assets load correctly (Snapchat photos, generated images)
- [ ] Responsive design verified on mobile and desktop
- [ ] Performance is acceptable (no lag in animations)

## Promotion Process

### Step 1: Verify Draft Build
1. Access the Draft Version 8 URL
2. Perform a hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
3. Verify all sections render correctly:
   - Hero section with Captain America wish
   - Photo booth carousel with 13 Snapchat photos
   - Friendship quotes grid (18 quotes)
   - Interactive cake section
   - Poetry section
4. Check browser console for any errors

### Step 2: Execute Promotion
The promotion is handled by the deployment system. The build artifacts from Draft Version 8 need to be copied/promoted to the production environment.

**Note:** This step requires infrastructure access and is typically executed via:
- CI/CD pipeline promotion command
- Deployment dashboard "Promote to Live" button
- Manual canister deployment with production configuration

### Step 3: Post-Promotion Verification

#### Cache Validation
1. Access the live/production URL
2. Perform a hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
3. Open browser DevTools → Network tab
4. Verify assets are loaded from production URL (not draft)
5. Check that no 404 errors occur for assets

#### Build Parity Check
Compare the following between draft and live:
- [ ] HTML title: "Happy Birthday Fariga! 🎂"
- [ ] Hero section displays Captain America wish image
- [ ] Carousel contains exactly 13 photos
- [ ] Quotes section displays 18 friendship quotes
- [ ] Cake section interactive functionality works
- [ ] All wine-red styling and luxury theme intact
- [ ] Footer attribution links to caffeine.ai with UTM params

#### Cross-Browser Testing
Test on at least 2 browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox or Safari

#### Mobile Verification
- [ ] Test on mobile device or responsive mode
- [ ] Verify touch interactions (carousel swipe, cake blow)
- [ ] Check that layout is responsive

### Step 4: Cache Busting
If users report seeing old content:
1. Verify the production build timestamp
2. Check CDN cache settings (if applicable)
3. Consider cache invalidation if needed
4. Instruct users to hard refresh their browsers

## Rollback Plan
If issues are discovered post-promotion:
1. Identify the previous stable production build
2. Execute rollback via deployment system
3. Investigate issues in draft environment
4. Re-test before attempting promotion again

## Success Criteria
- ✅ Live URL serves the same content as Draft Version 8
- ✅ No console errors on production
- ✅ All assets load successfully
- ✅ Interactive features work correctly
- ✅ Hard refresh loads updated version (no stale cache)
- ✅ Mobile and desktop layouts render properly

## Notes
- No code changes are required for this promotion
- The frontend codebase remains unchanged
- Only the deployment target/environment changes
- Asset paths remain the same (`/assets/...`)

## Timestamp
Promotion documented: February 16, 2026
Draft Version: 8
Target Environment: Production/Live
