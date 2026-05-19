import { LocalApi } from "./localApi";
import { ServerApi } from "./serverApi";


const isLocal =import.meta.env.VITE_STATIC_BACKEND === 'true'

const TaskApi = isLocal ? LocalApi : ServerApi


export default TaskApi