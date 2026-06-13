import axios from "axios";

export default axios.create({
    baseURL:"https://api.rawg.io/api",
    params:{
        key:'e06132f88e634a16a3d7557c67f2111c'
    }
})