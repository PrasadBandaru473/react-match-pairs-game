import PropTypes from "prop-types";

function Card({ isFlipped, symbol, onClick }) {
  return (
    <div className={`card ${isFlipped ? "flipped" : ""}`} onClick={onClick}>
      <div className="card-inner">
        <div className="card-front">{""}</div>
        <div className="card-back">{symbol}</div>
      </div>
    </div>
  );
}

Card.propTypes = {
  onClick: PropTypes.func,
  symbol: PropTypes.string,
  isFlipped: PropTypes.bool,
};

export default Card;
