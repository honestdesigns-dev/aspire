import './hero.css'
import hearticon from "../assets/hearticon.svg"
import scribbleicon from "../assets/scribble.svg"
import vattam from "../assets/vattam.svg"
import hero from "../assets/heroprofile.png"
import dpdpa from "../assets/dpdpa.png"
import schools from "../assets/Schools.png"
import parents from "../assets/Thousands of Parents.png"
import iso from "../assets/ISO.png"
import aws from "../assets/aws.png"
import platform from "../assets/photoplatform.png"
export default function Hero() {
    return (
        <section className='hero-container'>
            <h1 style={{ fontFamily: 'Boldonse', fontSize: '46px', lineHeight: '180%' }}>Connecting Schools and Parents <img src={hearticon} alt="" /></h1>
            <h1 style={{ fontFamily: 'Boldonse', fontSize: '46px', lineHeight: '1%', display: 'flex', gap: 16, margin: '20px' }}> Through Beautiful <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: 40 }}>Memories <img src={scribbleicon} alt="" /></span></h1>
            <p style={{ fontFamily: 'figtree', fontSize: '20px', lineHeight: '31px', width: '800px', margin: '0', fontWeight: '500' }}>Aspirelens simplifies school photography through seamless event management, secure galleries, and beautifully preserved student memories all in one modern platform.</p>
            <div className='hero-btns' style={{ display: 'flex', gap: '10px', margin: '30px' }}>
                <button className='primary-btn' style={{ fontSize: '18px', fontFamily: 'figtree' }}>See How It Works</button>
                <button className='secondary-btn' style={{ fontSize: '18px', fontFamily: 'figtree' }}>Book a Demo</button>
            </div>
            <div className='hero-image-container'>
                <img style={{ width: '326px', height: 'auto', position: 'absolute', zIndex: '-1', left: '0', top: '260px', width: '200px' }} src={vattam} alt="" />
                <img style={{ width: '326px', height: 'auto', position: 'absolute', zIndex: '-1', right: '0', top: '320px', width: '200px', rotate: '180deg' }} src={vattam} alt="" />
            </div>
            <div className='features-container'>
                <img src={hero} alt="" />
                <div class='sec-blur'></div>
                <div id='badges'>
                    <div className='badge' style={{ position: 'absolute', bottom: '0px', left: '280px', width: '240px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '215px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={dpdpa} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>DPDPA Compliant</span>
                        </div>
                    </div>
                    <div className='badge' style={{ position: 'absolute', bottom: '0px', right: '280px', width: '280px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '250px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={schools} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>250+ Trusted Schools</span>
                        </div>
                    </div>
                    <div className='badge' style={{ position: 'absolute', bottom: '-120px', left: '360px', width: '270px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '240px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={parents} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>Thousands of Parents</span>
                        </div>
                    </div>
                    <div className='badge' style={{ position: 'absolute', bottom: '-120px', right: '380px', width: '310px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '280px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={iso} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>ISO 27001:2022 Certified</span>
                        </div>
                    </div>
                    <div className='badge' style={{ position: 'absolute', bottom: '-240px', left: '280px', width: '340px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '315px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={aws} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>Secured with Cloud Storage</span>
                        </div>
                    </div>
                    <div className='badge' style={{ position: 'absolute', bottom: '-240px', right: '280px', width: '530px', height: '64px', padding: '10px 10px 10px 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', border: '4px solid #FFFFFF', background: 'linear-gradient(110deg, #FFF -57.37%, #E2E3FC 105.08%)', boxShadow: '0 0 43.893px 17.956px rgba(0, 0, 0, 0.06' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', width: '500px', height: '46px', padding: '5px 9.5px 6px 9.5px', alignItems: 'center', justifyContent: 'center', flexShrink: '0', borderRadius: '8px', boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.10))' }}>
                            <img src={platform} alt="" /><span style={{ fontFamily: 'figtree', fontSize: '18px', lineHeight: '20px', fontWeight: '600' }}>India's 1st Integrated School Photography Platform</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}