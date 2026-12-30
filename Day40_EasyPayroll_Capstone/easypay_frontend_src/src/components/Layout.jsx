import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {

    return (

        <>

            <Sidebar />

            <div
                style={{
                    marginLeft:"250px"
                }}
            >

                <Navbar />

                <div className="container-fluid p-4">

                    {children}

                </div>

            </div>

        </>

    );

}

export default Layout;