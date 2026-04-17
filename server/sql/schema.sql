-- server/sql/schema_11g.sql
-- Oracle 11G Compatible Schema (no IDENTITY columns)

-- Sequences
CREATE SEQUENCE seq_users START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_artist_profiles START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_artworks START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_auctions START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_bids START WITH 1 INCREMENT BY 1 NOCACHE;

-- Users table
CREATE TABLE users (
    user_id NUMBER PRIMARY KEY,
    username VARCHAR2(100) NOT NULL UNIQUE,
    email VARCHAR2(255) NOT NULL UNIQUE,
    password_hash VARCHAR2(255) NOT NULL,
    role VARCHAR2(20) NOT NULL,
    full_name VARCHAR2(200) NOT NULL,
    phone VARCHAR2(20),
    government_id VARCHAR2(100),
    bio VARCHAR2(4000),
    profile_image_path VARCHAR2(500),
    created_at TIMESTAMP DEFAULT SYSTIMESTAMP,
    updated_at TIMESTAMP DEFAULT SYSTIMESTAMP,
    is_active NUMBER(1) DEFAULT 1,
    CONSTRAINT chk_role CHECK (role IN ('artist', 'auctioneer', 'bidder'))
);

CREATE OR REPLACE TRIGGER trg_users_bi
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    IF :NEW.user_id IS NULL THEN
        SELECT seq_users.NEXTVAL INTO :NEW.user_id FROM dual;
    END IF;
    :NEW.created_at := SYSTIMESTAMP;
    :NEW.updated_at := SYSTIMESTAMP;
END;
/

CREATE OR REPLACE TRIGGER trg_users_bu
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    :NEW.updated_at := SYSTIMESTAMP;
END;
/

-- Artist profiles
CREATE TABLE artist_profiles (
    artist_id NUMBER PRIMARY KEY,
    user_id NUMBER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    studio_name VARCHAR2(200),
    specialization VARCHAR2(200),
    portfolio_url VARCHAR2(500),
    years_experience NUMBER,
    artist_statement VARCHAR2(4000),
    CONSTRAINT uq_artist_user UNIQUE (user_id)
);

CREATE OR REPLACE TRIGGER trg_artist_profiles_bi
BEFORE INSERT ON artist_profiles
FOR EACH ROW
BEGIN
    IF :NEW.artist_id IS NULL THEN
        SELECT seq_artist_profiles.NEXTVAL INTO :NEW.artist_id FROM dual;
    END IF;
END;
/

-- Artworks
CREATE TABLE artworks (
    artwork_id NUMBER PRIMARY KEY,
    artist_user_id NUMBER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title VARCHAR2(300) NOT NULL,
    description VARCHAR2(4000),
    medium VARCHAR2(200),
    dimensions VARCHAR2(100),
    year_created NUMBER(4),
    image_filename VARCHAR2(500) NOT NULL,
    image_path VARCHAR2(500) NOT NULL,
    thumbnail_path VARCHAR2(500),
    starting_price NUMBER(12,2),
    category VARCHAR2(100),
    tags VARCHAR2(500),
    is_available NUMBER(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT SYSTIMESTAMP,
    updated_at TIMESTAMP DEFAULT SYSTIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_artworks_bi
BEFORE INSERT ON artworks
FOR EACH ROW
BEGIN
    IF :NEW.artwork_id IS NULL THEN
        SELECT seq_artworks.NEXTVAL INTO :NEW.artwork_id FROM dual;
    END IF;
    :NEW.created_at := SYSTIMESTAMP;
    :NEW.updated_at := SYSTIMESTAMP;
END;
/

CREATE OR REPLACE TRIGGER trg_artworks_bu
BEFORE UPDATE ON artworks
FOR EACH ROW
BEGIN
    :NEW.updated_at := SYSTIMESTAMP;
END;
/

-- Auctions
CREATE TABLE auctions (
    auction_id NUMBER PRIMARY KEY,
    artwork_id NUMBER NOT NULL REFERENCES artworks(artwork_id) ON DELETE CASCADE,
    auctioneer_user_id NUMBER NOT NULL REFERENCES users(user_id),
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    starting_bid NUMBER(12,2) NOT NULL,
    current_bid NUMBER(12,2),
    reserve_price NUMBER(12,2),
    bid_increment NUMBER(12,2) DEFAULT 10.00,
    status VARCHAR2(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT SYSTIMESTAMP,
    CONSTRAINT chk_auction_status CHECK (status IN ('pending','active','ended','cancelled'))
);

CREATE OR REPLACE TRIGGER trg_auctions_bi
BEFORE INSERT ON auctions
FOR EACH ROW
BEGIN
    IF :NEW.auction_id IS NULL THEN
        SELECT seq_auctions.NEXTVAL INTO :NEW.auction_id FROM dual;
    END IF;
    :NEW.created_at := SYSTIMESTAMP;
END;
/

-- Bids
CREATE TABLE bids (
    bid_id NUMBER PRIMARY KEY,
    auction_id NUMBER NOT NULL REFERENCES auctions(auction_id) ON DELETE CASCADE,
    bidder_user_id NUMBER NOT NULL REFERENCES users(user_id),
    bid_amount NUMBER(12,2) NOT NULL,
    bid_time TIMESTAMP DEFAULT SYSTIMESTAMP,
    is_winning NUMBER(1) DEFAULT 0
);

CREATE OR REPLACE TRIGGER trg_bids_bi
BEFORE INSERT ON bids
FOR EACH ROW
BEGIN
    IF :NEW.bid_id IS NULL THEN
        SELECT seq_bids.NEXTVAL INTO :NEW.bid_id FROM dual;
    END IF;
    :NEW.bid_time := SYSTIMESTAMP;
END;
/

-- Indexes
CREATE INDEX idx_artworks_artist ON artworks(artist_user_id);
CREATE INDEX idx_auctions_artwork ON auctions(artwork_id);
CREATE INDEX idx_auctions_auctioneer ON auctions(auctioneer_user_id);
CREATE INDEX idx_bids_auction ON bids(auction_id);
CREATE INDEX idx_bids_bidder ON bids(bidder_user_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_auctions_status ON auctions(status);