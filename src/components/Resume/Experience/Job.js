import React from 'react';
import PropTypes from 'prop-types';
import Markdown from 'markdown-to-jsx';

import { useLanguage } from '../../../i18n/LanguageContext';

const Job = ({
  data: {
    name, position, url, startDate, endDate, summary, highlights,
  },
}) => {
  const { t, formatDate } = useLanguage();

  return (
    <article className="jobs-container">
      <header>
        <h4>
          {position} - <a href={url}>{name}</a>
        </h4>
        <p className="daterange">
          {' '}
          {formatDate(startDate, 'monthYear')} -{' '}
          {endDate ? formatDate(endDate, 'monthYear') : t('resume.present')}
        </p>
      </header>
      {summary ? (
        <Markdown
          options={{
            overrides: {
              p: {
                props: {
                  className: 'summary',
                },
              },
            },
          }}
        >
          {summary}
        </Markdown>
      ) : null}
      {highlights ? (
        <ul className="points">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
};

Job.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    position: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    startDate: PropTypes.string.isRequired,
    endDate: PropTypes.string,
    summary: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string.isRequired),
  }).isRequired,
};

export default Job;
