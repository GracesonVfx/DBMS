-- server/sql/schema.sql
-- Oracle 11G Compatible Schema strictly following ER and Relational Diagrams

-- Sequences
CREATE SEQUENCE seq_users START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_artist START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_consignor START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_bidder START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_event START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_item START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE seq_artwork START WITH 1 INCREMENT BY 1 NOCACHE;

-- Users table (For Authentication logic - maps to Artist/Bidder/Consignor via user_id)
CREATE TABLE users (
    user_id NUMBER PRIMARY KEY,
    username VARCHAR2(100) NOT NULL UNIQUE,
    email VARCHAR2(255) NOT NULL UNIQUE,
    password_hash VARCHAR2(255) NOT NULL,
    role VARCHAR2(20) NOT NULL,
    is_active NUMBER(1) DEFAULT 1,
    CONSTRAINT chk_role CHECK (role IN ('artist', 'consignor', 'bidder'))
);

CREATE OR REPLACE TRIGGER trg_users_bi
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    IF :NEW.user_id IS NULL THEN
        SELECT seq_users.NEXTVAL INTO :NEW.user_id FROM dual;
    END IF;
END;
/

-- Artist
CREATE TABLE Artist (
    Artist_Id NUMBER PRIMARY KEY,
    Fname VARCHAR2(100),
    Lname VARCHAR2(100),
    Style VARCHAR2(100),
    Nationality VARCHAR2(100),
    Mentor_Artist_Id NUMBER REFERENCES Artist(Artist_Id)
);

-- Consignor
CREATE TABLE Consignor (
    Consignor_Id NUMBER PRIMARY KEY,
    Name VARCHAR2(200),
    Consignor_Email VARCHAR2(255)
);

-- Bidder
CREATE TABLE Bidder (
    Bidder_Id NUMBER PRIMARY KEY,
    Name VARCHAR2(200),
    Registration_Date TIMESTAMP DEFAULT SYSTIMESTAMP
);

-- Phone_No (Multi-valued attribute for Bidder)
CREATE TABLE Phone_No (
    Bidder_Id NUMBER REFERENCES Bidder(Bidder_Id) ON DELETE CASCADE,
    Bidder_PhoNo VARCHAR2(20),
    PRIMARY KEY (Bidder_Id, Bidder_PhoNo)
);

-- Auction_Event
CREATE TABLE Auction_Event (
    Event_Id NUMBER PRIMARY KEY,
    Location VARCHAR2(200),
    Event_Name VARCHAR2(200),
    Event_Date TIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_event_bi
BEFORE INSERT ON Auction_Event
FOR EACH ROW
BEGIN
    IF :NEW.Event_Id IS NULL THEN
        SELECT seq_event.NEXTVAL INTO :NEW.Event_Id FROM dual;
    END IF;
END;
/

-- Auction_Item
CREATE TABLE Auction_Item (
    Item_Id NUMBER PRIMARY KEY,
    Lot_No VARCHAR2(50),
    Starting_Price NUMBER(12,2),
    Hammer_Price NUMBER(12,2),
    Consignor_Id NUMBER REFERENCES Consignor(Consignor_Id) ON DELETE SET NULL,
    Event_Id NUMBER REFERENCES Auction_Event(Event_Id) ON DELETE CASCADE,
    -- App functional fields
    status VARCHAR2(20) DEFAULT 'active',
    end_time TIMESTAMP DEFAULT SYSTIMESTAMP + INTERVAL '7' DAY,
    reserve_price NUMBER(12,2),
    bid_increment NUMBER(12,2) DEFAULT 10.00
);

CREATE OR REPLACE TRIGGER trg_item_bi
BEFORE INSERT ON Auction_Item
FOR EACH ROW
BEGIN
    IF :NEW.Item_Id IS NULL THEN
        SELECT seq_item.NEXTVAL INTO :NEW.Item_Id FROM dual;
    END IF;
END;
/

-- Artwork
CREATE TABLE Artwork (
    Artwork_Id NUMBER PRIMARY KEY,
    Title VARCHAR2(300),
    Year_Created NUMBER(4),
    Artist_Id NUMBER REFERENCES Artist(Artist_Id) ON DELETE CASCADE,
    Item_Id NUMBER REFERENCES Auction_Item(Item_Id) ON DELETE SET NULL,
    -- Added fields from previous schema needed for the app to function visually
    image_filename VARCHAR2(500),
    image_path VARCHAR2(500),
    thumbnail_path VARCHAR2(500),
    description VARCHAR2(4000),
    category VARCHAR2(100),
    medium VARCHAR2(200),
    dimensions VARCHAR2(100),
    tags VARCHAR2(500),
    is_available NUMBER(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT SYSTIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_artwork_bi
BEFORE INSERT ON Artwork
FOR EACH ROW
BEGIN
    IF :NEW.Artwork_Id IS NULL THEN
        SELECT seq_artwork.NEXTVAL INTO :NEW.Artwork_Id FROM dual;
    END IF;
END;
/

-- Bids_On
CREATE TABLE Bids_On (
    Item_Id NUMBER REFERENCES Auction_Item(Item_Id) ON DELETE CASCADE,
    Bidder_Id NUMBER REFERENCES Bidder(Bidder_Id) ON DELETE CASCADE,
    Result VARCHAR2(100),
    Bid_Amount NUMBER(12,2) NOT NULL,
    Bid_Time TIMESTAMP DEFAULT SYSTIMESTAMP,
    PRIMARY KEY (Item_Id, Bidder_Id, Bid_Time)
);

EXIT;