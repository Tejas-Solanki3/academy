import { Link, Outlet} from "react-router-dom";

export default function DashboardLayout() {
    return (
        <div>
            <h1> Dashboard </h1>

            <nav style = {{ display:"flex", gap:"1rem"}}>
                <Link to = "profile"> Profile </Link>
                <Link to={"settings"}> Settings </Link>
            </nav>

            <Outlet/>
        </div>
    );
}