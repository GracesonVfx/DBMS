-- server/sql/view_details.sql
-- Run this script in SQL*Plus to view all database details with proper formatting.
-- Usage: @view_details.sql

SET PAGESIZE 100
SET LINESIZE 200
SET VERIFY OFF
SET FEEDBACK OFF

PROMPT ===============================================================================
PROMPT CHROMATIQUE GALLERY - DATABASE REPORT
PROMPT ===============================================================================

PROMPT 
PROMPT --- USERS ---
COLUMN user_id FORMAT 9999 HEADING 'ID'
COLUMN username FORMAT A15 HEADING 'Username'
COLUMN email FORMAT A25 HEADING 'Email'
COLUMN role FORMAT A12 HEADING 'Role'
COLUMN full_name FORMAT A20 HEADING 'Full Name'
COLUMN is_active FORMAT 9 HEADING 'Active'

SELECT user_id, username, email, role, full_name, is_active 
FROM users 
ORDER BY user_id;

PROMPT 
PROMPT --- ARTIST PROFILES ---
COLUMN studio_name FORMAT A25 HEADING 'Studio Name'
COLUMN specialization FORMAT A20 HEADING 'Specialization'
COLUMN years_experience FORMAT 99 HEADING 'Years Exp'

SELECT u.username, a.studio_name, a.specialization, a.years_experience
FROM artist_profiles a
JOIN users u ON a.user_id = u.user_id
ORDER BY u.user_id;

PROMPT 
PROMPT --- ARTWORKS ---
COLUMN artwork_id FORMAT 9999 HEADING 'Art ID'
COLUMN title FORMAT A30 HEADING 'Title'
COLUMN category FORMAT A15 HEADING 'Category'
COLUMN base_price FORMAT $999,999.99 HEADING 'Base Price'
COLUMN status FORMAT A15 HEADING 'Status'

SELECT a.artwork_id, u.username as artist, a.title, a.category, a.base_price, a.status
FROM artworks a
JOIN users u ON a.artist_id = u.user_id
ORDER BY a.artwork_id;

PROMPT 
PROMPT --- AUCTIONS ---
COLUMN auction_id FORMAT 9999 HEADING 'Auct ID'
COLUMN start_time FORMAT A20 HEADING 'Start Time'
COLUMN end_time FORMAT A20 HEADING 'End Time'
COLUMN current_bid FORMAT $999,999.99 HEADING 'Current Bid'
COLUMN status FORMAT A15 HEADING 'Status'

SELECT auc.auction_id, art.title, auc.start_time, auc.end_time, auc.current_bid, auc.status
FROM auctions auc
JOIN artworks art ON auc.artwork_id = art.artwork_id
ORDER BY auc.auction_id;

PROMPT 
PROMPT --- RECENT BIDS ---
COLUMN bid_id FORMAT 9999 HEADING 'Bid ID'
COLUMN bidder FORMAT A15 HEADING 'Bidder'
COLUMN bid_amount FORMAT $999,999.99 HEADING 'Amount'
COLUMN bid_time FORMAT A20 HEADING 'Time'

SELECT b.bid_id, u.username as bidder, art.title, b.bid_amount, b.bid_time
FROM bids b
JOIN users u ON b.bidder_id = u.user_id
JOIN auctions auc ON b.auction_id = auc.auction_id
JOIN artworks art ON auc.artwork_id = art.artwork_id
ORDER BY b.bid_time DESC
FETCH FIRST 10 ROWS ONLY;

PROMPT ===============================================================================
PROMPT REPORT COMPLETE
PROMPT ===============================================================================

SET FEEDBACK ON
