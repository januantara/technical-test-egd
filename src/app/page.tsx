import Navbar from '../components/ui/shared/Navbar';


const Home = () => {
    // const user = sessionStorage.getItem('user');

    return (
        <div>
            <Navbar />
            <main className='grid place-items-center px-8 py-20'>
                <div className="user-info">
                    <h2>Selamat siang/sore/malam</h2>
                    <h4>Email tanpa @</h4>
                    <p>Tampilkan jam sekarang</p>
                </div>
            </main>
        </div>
    );
}


export default Home;