import { useEffect, useState } from 'react'
import { useGetAllArticles, useGetSingleArticles } from '../hooks/useGetArticles'
import { Navigate } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import { ArticleItem } from '../components/articleItem';

const limitPerPage = 10
export function Articles() {
    const [search, setSearch] = useState('')
    const [filterStatus, setFilterStatus] = useState(null)
    const [page, setPage] = useState(1)

    const navigate = useNavigate()
    const [posts, setPosts] = useState([])

    const { isLoading, isFetching, isError, error, data } = useGetAllArticles({
        status: filterStatus, search: search,
        limit: limitPerPage, page: page
    })


    const handleSearchInputChange = (value) => {
        setSearch(value)
        setPage(1)
    }
    const handleSelectFilter = (value) => {
        setFilterStatus(value || null)
        setPage(1)

    }
    const handleArticleModification = (id) => {
        navigate(`articles/${id}`)
    }
    const handleNextPage = () => {
        const pageVerifying = page < Math.ceil(data.totalPost / limitPerPage)
        if (pageVerifying) {
            setPage((v) => v + 1)
        }
        else {
            setPage((v) => v)
        }
    }

    useEffect(() => {
        if (data) {
            setPosts(data.validPosts)
        }
    }, [data])



    if (isError) {
        return <div className='badge text-center badge-error badge-ghost'>
            <span className='skeleton skeleton-text 
            text-error font-bold'>Une erreur est survenue pendant le chargement des articles  :
                {error?.message || error?.response?.data?.message || error?.response?.message} </span>
        </div>
    }


    return <div className='w-full'>
        <h2 className='w-fit'>Listes des articles</h2>

        <div className='my-1 grid my-6 max-w-full grid-rows-2 gap-4 
        justify-items-center
        md:grid-cols-2'>
            <label htmlFor="searchInput"
                className="flex w-full justify-center floating-label">
                <input autoFocus type="text" value={search}
                    placeholder='Tapez votre recherche ici'
                    id='searchInput'
                    className='input w-full'
                    onChange={(e) => handleSearchInputChange(e.target.value)} />
                <span>Tapez votre recherche ici</span>
            </label>

            <select className='select'
                name='statusFilter'
                onChange={(e) => handleSelectFilter(e.target.value)}>
                <option disabled={true}> filter</option>
                <option value=''> Tous</option>
                <option value='publié'> Publié</option>
                <option value='retiré'> Retiré</option>
            </select>
        </div>

        {isLoading && isLoading === true ?
            <div className='text-center pt-8 w-full h-30'>
                <span className='skeleton skeleton-text pr-4'>...Chargement des Articles </span>
                <span className='loading loading-bar text-primary loading-xl'></span>
            </div>
            :
            <div>
                <table className='w-full font-medium table table table-zebra overflow-x-auto'>
                    <thead>
                        <tr className='text-center bg-neutral'>
                            <th>ID</th>
                            <th className='px-20'>Title</th>
                            <th>Date de création</th>
                            <th>Status</th>
                            <th className='px-20'>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {posts.length === 0 ?
                            <tr className='h-20 text-center'>
                                <td className='font-blod' colSpan={4}>aucun article trouvé</td>
                            </tr> 
                        :
                        
                        posts.map((item) => (<ArticleItem article={item} key={item.id}
                        handleArticleModification={handleArticleModification} />))}
                    </tbody>

                    <tfoot>
                        <tr className='text-center'>
                            <td colSpan={4}> Article corporate &copy;</td>
                        </tr>
                    </tfoot>
                </table>
                <div className='mt-4 flex justify-self-end '>
                    {
                        (!isFetching && !isLoading) ?
                            <button className='btn btn-accent'
                                onClick={handleNextPage}>
                                Page Suivante
                            </button>
                            :
                            <button className='btn btn-base-300 btn-disabled btn-outline'>
                                ...chargement
                                <span className='ml-3 btn loading loading-spinnal'>
                                </span>
                            </button>
                    }
                </div>

            </div>
        }


    </div>
}

