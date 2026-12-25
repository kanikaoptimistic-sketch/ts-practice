function getPaths(obj: any, prefix: string = ''): string[] {
    const result: string[] = [];
  
    for (const key of Object.keys(obj)) {
      const path = prefix ? prefix + '.' + key : key;
      const value = obj[key];
  
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        result.push(...getPaths(value, path));
      } else {
        result.push(path);
      }
    }
    return result;
  }

  const data = {
    user: {
      name: 'Kanika',
      address: { city: 'Delhi', pin: 110001 }
    },
    active: true
  };
  console.log(getPaths(data));