import { useRoutes, Link } from 'react-router-dom'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import EditCreator from './pages/EditCreator'
import AddCreator from './pages/AddCreator'
import BackToTop from './components/BackToTop';

const App = () => {
    // Navigation Bar Component
    const Navbar = () => (
        <nav>
            <ul>
                <li><Link to="/">🎭 The Comedianverse</Link></li>
            </ul>
            <ul>
                <li><Link to="/">View All</Link></li>
                <li><Link to="/new" role="button">Add Comedian</Link></li>
            </ul>
        </nav>
    );

    // Define Routes
    let element = useRoutes([
        { path: "/", element: <ShowCreators /> },
        { path: "/creator/:id", element: <ViewCreator /> },
        { path: "/edit/:id", element: <EditCreator /> },
        { path: "/new", element: <AddCreator /> }
    ]);

    return (
        <div className="app">
            <Navbar />
            <main className="container">
                {element}
                <BackToTop />
            </main>
        </div>
    );
}

export default App;