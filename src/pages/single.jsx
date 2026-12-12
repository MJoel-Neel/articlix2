import { useParams, useNavigate } from "react-router-dom"
import { useGetSingleArticles, useGetAllArticles } from '../hooks/useGetArticles'
import { useUpdateArticle } from '../hooks/useUpdateArticle'
import { useState, useEffect } from "react"
import { MyPortal } from "../components/myportal"
import { motion } from "framer-motion"
import { updateArticle } from '../api/article'


export function Single() {
    const id = (parseInt(useParams().id || '0', 10))
    const { data, error: queryError, isFetching, isError: isQueryError, isLoading } = useGetSingleArticles(id)
    const [article, setArticle] = useState({
        id: 0,
        status: null,
        body: 'content',
        title: 'title'
    })

    const navigate = useNavigate()

    useEffect(() => {
        if (data) {
            setArticle(data)
        }
    }, [id, data])


    const { mutate, mutateAsync, isPending, data: mutateData, isError: isMutateError, error: mutateError, isSuccess } = useUpdateArticle()


    const handleTitle = (value) => {
        setArticle(article => ({ ...article, title: value }))
    }
    const handleBody = (value) => {
        setArticle(article => ({ ...article, body: value }))
    }
    const handleStatus = (status) => {
        setArticle(article => ({ ...article, status: status }))
    }

    const updateMutation = useUpdateArticle()
    const handleSave = () => {
        mutate({ id: id, payload: {...article, date: new Date().toISOString()} },
            {
                onSuccess: async () => {
                    await new Promise((resolve) => setTimeout(resolve, 1000))
                    navigate('/articles')
                }
            }
        )

    }


    if (!data) {
        return <MyPortal>
            <motion.p
                className="alert alert-outline alert-error top-15 bg-error/30 py-5 text-sm absolute w-full"
                style={{ left: "50%", transform: "translateX(-50%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
            >
                Aucun Article trouvé ⛔
            </motion.p>

        </MyPortal>
    }

    if (isLoading || isFetching) {
        return <div className="text-center">
            <span className="mr-4 loading loading-bars text-info"></span>
            chargement de l'articles...
        </div>
    }

    if (isQueryError || isMutateError) {
        const error = mutateError || queryError
        return <div className="alert alert-error alert-outline text-center">
            <span className="">Nous avons rencontré une erreur</span>
            <br />
            <span className="">{
                error?.message || error?.response?.data || error?.response?.data?.message || "Erreur inconnue"
            }</span>
        </div>
    }

    return <div>
        {isSuccess && <MyPortal>
            <motion.p
                className="alert alert-outline alert-success top-15 bg-primary/30 py-5 text-sm absolute w-9/10"
                style={{ left: "50%", transform: "translateX(-50%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
            >
                L'article a été enregistrer avec succès ✅
            </motion.p>

        </MyPortal>}



        <p className="py-3 font-bold pl-3 bg-neutral w-full text-neutral-content">
            <span className="mr-3 text-neutral-content/30">#ID : </span> {article.id}  </p>

        <div className="grid gap-4 grid-cols-1 my-3 md:grid-cols-2">
            <div className="md:grid mb-3">
                <label htmlFor="title"
                    className="font-bold my-3 inline-block"> Title  </label>
                <input type="text" value={article.title} id="title"
                    className="input  input-bordered pl-4 font-medium md:w-full"
                    onChange={(e) => handleTitle(e.target.value)} />
            </div>

            <div>
                <label
                    className="font-bold my-3 inline-block mr-3 md:block"> Status :   </label>
                <label htmlFor="publie">Publié
                    <input type="radio" name="status"
                        checked={article.status === 'publié' ? true : false}
                        className="ml-2 radio radio-success" id="publie"
                        onChange={() => handleStatus('publié')} />
                </label>
                <label htmlFor="retire" className="ml-3">retiré
                    <input type="radio" name="status"
                        checked={article.status === 'retiré' ? true : false}
                        className="ml-2 radio radio-warning" id="retire"
                        onChange={() => handleStatus('retiré')} />
                </label>

            </div>
        </div>

        <div className="md:grid">
            <label htmlFor="body"
                className="font-bold my-3 inline-block"> Body  </label>
            <textarea id="body" className="textarea md:w-full min-h-40 py-3 pl-4 font-medium"
                value={article.body}
                onChange={(e) => handleBody(e.target.value)} />
        </div>

        <div className="my-10" >
            {isPending === true ?
                <button className="btn btn-base-300 btn-outline skeleton" disabled>
                    <span className="loading loading-spinnal"></span> Enregitrement...
                </button>
                :
                <button className="btn btn-primary btn-outline"
                    onClick={handleSave}>
                    Enregistrer
                </button>
            }
        </div>
    </div >

}

