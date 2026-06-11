import atlasian from '../assets/atlassian.png'
import dropbox from '../assets/dropbox.png'
import google from '../assets/google.png'
import shopify from '../assets/shopify.png'
import slack from '../assets/slack.png'
import './trust.css'
export default function trust() {
    return (
        <section style={{ marginTop: '-100px', zIndex: '1' }} className="trust-section">
            <div className='trust-container' style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '40px', marginBottom: '40px' }}>
                <hr style={{ width: '100%', color: 'var(--primary-btn-bg)' }} />
                <h1>Schools That Trust Aspirelens</h1>
                <hr style={{ width: '100%', color: 'var(--primary-btn-bg)' }} />
            </div>
            <div className="marquee">
                <div className="marquee-content">
                    <img src={google} alt="Google" />
                    <img src={dropbox} alt="Dropbox" />
                    <img src={slack} alt="Slack" />
                    <img src={shopify} alt="Shopify" />
                    <img src={atlasian} alt="Atlassian" />
                </div>
                <div className="marquee-content" aria-hidden="true">
                    <img src={google} alt="Google" />
                    <img src={dropbox} alt="Dropbox" />
                    <img src={slack} alt="Slack" />
                    <img src={shopify} alt="Shopify" />
                    <img src={atlasian} alt="Atlassian" />
                </div>
            </div>
        </section>
    )
}
