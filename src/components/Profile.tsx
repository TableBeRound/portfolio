import { site } from '../content/site'
import './Profile.css'

// Under the hero: about on a lavender band, then experience, skills and contributions on white.
export default function Profile() {
  const { about, experience, skills, contributions } = site
  return (
    <section className="profile" aria-label="Profile">
      <div className="profile-about-band">
        <div id="about" className="wrap profile-about">
          <h2 className="sr-only">About</h2>
          <p className="profile-lead">{about.lead}</p>
          <p className="profile-rest">
            {about.rest[0]}
            <em className="profile-accent">{about.rest[1]}</em>
            {about.rest[2]}
          </p>
        </div>
      </div>

      <div className="wrap profile-inner">
        <div>
          <h2 className="profile-heading">Experience</h2>
          <ul className="profile-list profile-experience">
            {experience.map((job, i) => (
              <li key={i}>
                <span className="profile-name">{job.role}</span>
                <span className="profile-detail">{job.company}</span>
                <span className="profile-years">{job.years}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="profile-heading">Skills</h2>
          <table className="profile-skills">
            <tbody>
              {skills.map((group, i) => (
                <tr key={i}>
                  <th scope="row">{group.label}</th>
                  <td>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="profile-heading">{contributions.heading}</h2>
          <ul className="profile-list profile-contributions">
            {contributions.items.map((item) => (
              <li key={item.name}>
                <span className="profile-name">{item.name}</span>
                <span className="profile-detail">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
