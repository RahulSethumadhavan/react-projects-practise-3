const Button = props => {
  const {className, buttonText} = props

  return <button className={`button ${className}`}>{buttonText}</button>
}

const element = (
  <div className='socialBtnContainer'>
    <div className='contentContainer'>
      <h1 className='heading'>Social Buttons</h1>
      <div className='buttonContainer'>
        <Button className='likeBtn btn'/>
        <Button className='commentBtn btn'/>
        <Button className='shareBtn btn'/>
      </div>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
