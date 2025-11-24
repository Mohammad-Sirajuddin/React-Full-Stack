import axios from "axios";

export async function AddParts(name:string,category:string,material:string,diameter:number) {
    const response = await axios.post("http://localhost:3000/api/parts",{
            name:name,
            category:category,
            material:material,
            diameter:diameter
    },{
        headers:{
            token:localStorage.getItem("token")
        }
    });

    return response.data
}

export async function deleteParts(id:number) {
    const response = await axios.delete(`http://localhost:3000/api/parts/${id}`,{
            headers:{
                token:localStorage.getItem("token")
            }
    })

    return response.data
}

export async function getParts() {
    const response = await axios.get("http://localhost:3000/api/parts",{
        headers:{
            token:localStorage.getItem("token")
        }
    })

    return response.data.Parts
}