export function Credentials() {
  return (
    <section id="credentials">
      <div className="wrap">
        <div className="eyebrow rv">Credentials</div>
        <div className="sec-title rv">
          Where I <span className="gr">Learned</span>
        </div>
        <div className="creds-grid">
          <div>
            <div className="cred-col-label">Education</div>
            <div className="cred-card rv">
              <div className="cred-ico">
                <i className="fas fa-graduation-cap" />
              </div>
              <div className="cred-body">
                <h4>Master of Science, Computer Science</h4>
                <p>University of Maryland, Baltimore County</p>
                <small>UMBC · USA</small>
              </div>
            </div>
            <div className="cred-card rv" style={{ ['--d' as string]: '.1s' }}>
              <div className="cred-ico">
                <i className="fas fa-university" />
              </div>
              <div className="cred-body">
                <h4>B.Tech, Computer Science &amp; Engineering</h4>
                <p>Andhra University</p>
                <small>Visakhapatnam · India</small>
              </div>
            </div>
          </div>
          <div>
            <div className="cred-col-label">Certifications</div>
            <div className="cred-card rv">
              <div className="cred-ico">
                <i className="fab fa-aws" />
              </div>
              <div className="cred-body">
                <h4>AWS Certified Developer</h4>
                <p>Associate · Amazon Web Services</p>
                <small>Cloud development &amp; deployment</small>
              </div>
            </div>
            <div className="cred-card rv" style={{ ['--d' as string]: '.1s' }}>
              <div className="cred-ico">
                <i className="fab fa-aws" />
              </div>
              <div className="cred-body">
                <h4>AWS Solutions Architect</h4>
                <p>Associate · Amazon Web Services</p>
                <small>Cloud architecture &amp; design</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
