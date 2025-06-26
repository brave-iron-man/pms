import { useNavigate, useParams, useLocation, Outlet } from "react-router-dom";
/**
 * @desc 路由相关
 * @returns
 */

function useRouter() {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();

    return { navigate, params, location, Outlet };
}

export default useRouter;
