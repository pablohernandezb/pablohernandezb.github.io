import React from 'react';
import PropTypes from 'prop-types';

const CategoryButton = ({
  handleClick, active, label, text,
}) => (
  <button
    className={`skillbutton ${active[label] ? 'skillbutton-active' : ''}`}
    type="button"
    onClick={() => handleClick(label)}
  >
    {text || label}
  </button>
);

CategoryButton.propTypes = {
  label: PropTypes.string.isRequired,
  text: PropTypes.string,
  handleClick: PropTypes.func.isRequired,
  active: PropTypes.objectOf(PropTypes.bool.isRequired).isRequired,
};

CategoryButton.defaultProps = {
  text: null,
};

export default CategoryButton;
