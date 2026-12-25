import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Markdown from 'markdown-to-jsx';

// Links inside the site ("/about") go through the router so they don't
// reload the page; everything else stays a plain anchor.
const ProseLink = ({ href, children, ...rest }) => (
  href.startsWith('/') && !href.startsWith('//')
    ? <Link to={href} {...rest}>{children}</Link>
    : <a href={href} {...rest}>{children}</a>
);

ProseLink.propTypes = {
  href: PropTypes.string,
  children: PropTypes.node,
};

ProseLink.defaultProps = {
  href: '',
  children: null,
};

// Renders translated copy written in markdown. Block mode (default) emits bare
// <p>/<ul> elements; `inline` emits only the inline content.
const Prose = ({ children, inline }) => (
  <Markdown
    options={{
      forceBlock: !inline,
      forceInline: inline,
      wrapper: React.Fragment,
      overrides: { a: ProseLink },
    }}
  >
    {children}
  </Markdown>
);

Prose.propTypes = {
  children: PropTypes.string.isRequired,
  inline: PropTypes.bool,
};

Prose.defaultProps = {
  inline: false,
};

export default Prose;
