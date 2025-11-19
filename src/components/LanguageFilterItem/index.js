import './index.css'

const LanguageFilterItem = props => {
  const {
    isSelected,
    languageFilter,
    setSelectedLanguageFilterAndGetRepositories,
  } = props
  const className = isSelected ? 'list-item color-item' : 'list-item'
  const {id, language} = languageFilter

  const onClickLanguage = () => {
    setSelectedLanguageFilterAndGetRepositories(id)
  }

  return (
    <li className={className}>
      <button type="button" className="list-button" onClick={onClickLanguage}>
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
