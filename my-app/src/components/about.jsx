import about_pic from '../assets/about-pic.png'
import schoolbadge from '../assets/schools-badge.png'
import arrowdashed from '../assets/arrowdashed.png'
export default function About() {
    return (
        <section style={{ marginTop: '80px' }}>
            <div>
                <h1 style={{ fontFamily: 'Boldonse', fontSize: '46px', lineHeight: '180%' }}>About Aspirelens</h1>
                <p style={{ width: '1060px' }}>Aspirelens is built to simplify how schools capture, manage, and preserve student memories through one connected photography ecosystem. From event scheduling and student management to secure gallery delivery and parent ordering, Aspirelens brings every part of the photography journey into a seamless modern experience.</p>
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="grid-card" style={{ backgroundColor: '#FFE8DE', padding: '30px 19px 52px 30px', alignItems: 'center', borderRadius: '51px', width: '362px' }}>
                        <h2 style={{ fontFamily: 'Boldonse', fontSize: '28px', lineHeight: '180%', textAlign: 'start' }}>Our Mission</h2>
                        <p style={{ textAlign: 'start' }}>Simplifying photo day operations with secure workflows, seamless gallery delivery, and meaningful memories for every family.</p>
                    </div>
                    <div className="grid-card" style={{ backgroundColor: '#EFF0FE', padding: '30px 19px 52px 30px', alignItems: 'center', borderRadius: '51px', width: '362px' }}>
                        <h2 style={{ fontFamily: 'Boldonse', fontSize: '28px', lineHeight: '180%', textAlign: 'start' }}>Powered by Smart Workflows</h2>
                        <p style={{ textAlign: 'start' }}>Automation, organized workflows, and centralized operations built for growing institutions.</p>
                        <button style={{ backgroundColor: '#47008F', color: '#FFFFFF', border: 'none', borderRadius: '50px', padding: '20px 20px', cursor: 'pointer', fontSize: '18px', marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>How Aspirelens Works?</button>
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '690px' }}>
                    <div className="grid-card" style={{ backgroundColor: '#FAECD2', padding: '30px 0', alignItems: 'center', borderRadius: '51px', height: '100%', width: '489px', overflow: 'hidden' }}>
                        <h2 style={{ fontFamily: 'Boldonse', fontSize: '28px', lineHeight: '180%', textAlign: 'start', paddingLeft: '30px' }}>We Aspirelens</h2>
                        <p style={{ padding: '0 30px', textAlign: 'start' }}>A seamless digital experience replacing outdated school photography processes.</p>
                        <img style={{ width: '480px' }} src={about_pic} alt="" />
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="grid-card" style={{ backgroundColor: '#E8F5EE', padding: '30px 19px 52px 30px', alignItems: 'center', borderRadius: '51px', width: '362px' }}>
                        <h2 style={{ fontFamily: 'Boldonse', fontSize: '28px', lineHeight: '180%', textAlign: 'start' }}>One Connected Ecosystem</h2>
                        <p style={{ textAlign: 'start' }}>Connecting schools, parents, and photographers through one seamless photography experience.</p>
                        <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'start', position: 'relative' }}>
                            <div style={{ width: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', background: '#ffffff', padding: '0px 10px', borderRadius: '51px' }}>
                                <img style={{ width: '30px', height: '30px' }} src={schoolbadge} alt="" /> <p>Schools</p>
                            </div>
                            <img style={{ position: 'absolute', left: '110px', top: '-46px' }} src={arrowdashed} alt="" />
                            <div style={{ width: '180px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', background: '#ffffff', padding: '0px 10px', borderRadius: '51px' }}>
                                <img style={{ width: '30px', height: '30px' }} src={schoolbadge} alt="" /> <p>Photographers</p>
                            </div>
                            <div style={{ width: '110px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', background: '#ffffff', padding: '0px 10px', borderRadius: '51px' }}>
                                <img style={{ width: '30px', height: '30px' }} src={schoolbadge} alt="" /> <p>Parents</p>
                            </div>
                            <img style={{ position: 'absolute', left: '130px', top: '66px', rotate: '180deg' }} src={arrowdashed} alt="" />
                        </div>
                    </div>
                    <div className="grid-card" style={{ backgroundColor: '#E8EFF5', padding: '30px 19px 52px 30px', alignItems: 'center', borderRadius: '51px', width: '362px' }}>
                        <h2 style={{ fontFamily: 'Boldonse', fontSize: '28px', lineHeight: '180%', textAlign: 'start' }}>Our Team Infrastructure</h2>
                        <p style={{ textAlign: 'start' }}>Experienced professionals delivering seamless school photography experiences.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}