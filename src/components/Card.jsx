import PropTypes from 'prop-types'

const Card = ({ title, description, technologies, link }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      {technologies && <p className="card-tech">Tech: {technologies}</p>}
      {link && (
        <p>
          <a href={link} target="_blank" rel="noreferrer">
            View Project
          </a>
        </p>
      )}
    </div>
  )
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  technologies: PropTypes.string,
  link: PropTypes.string,
}

export default Card