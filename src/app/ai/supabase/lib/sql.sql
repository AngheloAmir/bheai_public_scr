CREATE TABLE englishhelpers_users(
    id              serial PRIMARY KEY,
    user_id         uuid REFERENCES auth.users (id) DEFAULT auth.uid(),
    name            text DEFAULT 'anonymous',
    email           text,
    username        text UNIQUE,
    password        text,
    joined          timestamp with time zone DEFAULT NOW(),
    level           integer DEFAULT 0,
    subscription    text DEFAULT 'basic',
    dailylimit      integer DEFAULT 100,
    maxlimit        integer DEFAULT 500,
    currentusage    integer DEFAULT 0,
    totalusage      integer DEFAULT 0,
    waitbefore      integer DEFAULT 10,
    inputwordlimit  integer DEFAULT 100,
    outputwordlimit integer DEFAULT 100
);

INSERT INTO englishhelpers_users (user_id, name, email, username, password)
VALUES (
    '7c0cc530-1f5c-42b0-8bc8-944e31c25d57',
    'Anonymous',
    'defaultuser@default.com',
    'defaultuser',
    '123456789'
);

--==========================================================
--==========================================================
CREATE TABLE englishhelpers_news(
    id        serial PRIMARY KEY,
    text      text,
    image     text,
    created   timestamp with time zone DEFAULT NOW()
);
INSERT INTO englishhelpers_news (text, image) VALUES ('Sample text', 'none');


--==========================================================
--==========================================================
CREATE TYPE user_detail_type AS (
    id              int,
    user_id         uuid,
    name            text,
    email           text,
    username        text,
    password        text,
    joined          timestamp with time zone,
    level           integer,
    subscription    text,
    dailylimit      integer,
    maxlimit        integer,
    currentusage    integer,
    totalusage      integer,
    waitbefore      integer,
    inputwordlimit  integer,
    outputwordlimit integer
);

CREATE OR REPLACE FUNCTION increment(x int, userid uuid) 
RETURNS user_detail_type AS
$$
DECLARE
    user_detail user_detail_type;
BEGIN
    UPDATE englishhelpers_users 
    SET currentusage = currentusage + x, totalusage = totalusage + x
    WHERE user_id = userid
    RETURNING * INTO user_detail;
    
    RETURN user_detail;
END;
$$ 
LANGUAGE plpgsql VOLATILE;

--==========================================================
--==========================================================
--ANONYMOUS USER WHO ACCEPTS THE TERMS AND CONDITIION
CREATE TABLE englishhelpers_anonymous_users(
    id            serial PRIMARY KEY,
    name          text,
);
