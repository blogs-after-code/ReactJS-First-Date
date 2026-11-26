function customrender (reactElement, container) {
    /* const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    domElement.setAttribute('href', reactElement.props.href)

    domElement.setAttribute('target', reactElement.props.target)
    container.appendChild(domElement) */
    //optimise above code using for loop
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    //by this loop tbh!
    for (const prop in reactElement.props) {
        // Skip the 'children' property
        if (prop === 'children') continue

        domElement.setAttribute(prop, reactElement.props[prop])
    }
    container.appendChild(domElement)
}

const reactElement = {
    type: "a",
    props: {
        href: "https://www.google.com",
        target: '_blank',
    },
    children: 'click here to visit google' 
}

const maincontainer = document.querySelector('#root')
customrender(reactElement, maincontainer)