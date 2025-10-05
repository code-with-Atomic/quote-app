import React, { useState, useEffect } from 'react';
import './RandomQuote.css';
import twitter_icon from '../Assets/twitter.png';
import reload_icon from '../Assets/reload.png';

const RandomQuote = () => {
  const [quote, setQuote] = useState({
    text: "Strength and growth come only through continuous effort and struggle.",
    author: "Napoleon Hill",
  });

  // Fetch a random quote from the API
  const getQuote = async () => {
    try {
      const response = await fetch("https://api.quotable.io/random");
      const data = await response.json();
      setQuote({
        text: data.content,
        author: data.author,
      });
    } catch (error) {
      console.error("Error fetching quote:", error);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

 
  const tweetQuote = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text="${quote.text}" - ${quote.author}`;
    window.open(tweetUrl, "_blank");
  };

  return (
    <div className="container">
      <div className="quote">"{quote.text}"</div>
      <div className="line"></div>
      <div className="bottom">
        <div className="author">- {quote.author}</div>
        <div className="icons">
          <img
            src={reload_icon}
            alt="New quote"
            onClick={getQuote}
            className="icon-btn"
          />
          <img
            src={twitter_icon}
            alt="Tweet quote"
            onClick={tweetQuote}
            className="icon-btn"
          />
        </div>
      </div>
      <h5>code-with-Atomic</h5>
    </div>
  );
};

export default RandomQuote;
