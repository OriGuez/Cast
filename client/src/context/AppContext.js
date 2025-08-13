import { createContext, useEffect, useMemo, useState } from "react";
import { keyBy } from 'lodash'
import { axiosInstance } from "../api/apiClient";


const formatCastToMap = (castArray)=>{
    const members = castArray.map((member)=> member.person)
    const cast = keyBy(members, 'id')
    return cast;
}
const getCastData = async () => {
    const { data } = await axiosInstance.get('/cast');
   return formatCastToMap(data);
}


export const CastContext = createContext();
export const CastProvider = ({ children }) => {
    const [cast, setCast] = useState(null);
    const [selectedId, setSelectedId] = useState(null)

    useEffect(()=> {
        getCastData().then((cast)=> {
           setCast(cast)
        })
    }, [])


    const removeMemberFromCache = async (id) => {
        try {
            const { data } = await axiosInstance.delete(`/cast/${id}`);
            console.log("data", data)
            setCast(formatCastToMap(data));
            setSelectedId(null);
        } catch(err) {
            console.error("Failed to remove from cache", err);
        }

    }

    const updateComment = async(id, comment) => {
        try {

            const { data } = await axiosInstance.put(`/cast/${id}/comment`, { comment});
            console.log("data", data)
            setCast((prev)=> ({...prev, [id]: {...prev[id], comment}}))
        } catch(err) {
            console.error("Failed to update comment", err);
        }
    }

    const currentCastMember = selectedId ? cast[selectedId] : null
    
    return (
        <CastContext.Provider value={{ cast, selectedId, setSelectedId, currentCastMember, updateComment , removeMemberFromCache}}>
            {children}
        </CastContext.Provider>
    )


}