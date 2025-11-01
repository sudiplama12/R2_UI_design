<div className="w-full bg-blue-100 p-4 rounded-xl overflow-x-auto">
  <div className="flex gap-6">
    {users.map((user, idx) => (
      <RightCard
        key={idx}
        img={user.img}
        intro={user.intro}
        tag={user.tag}
       
      />
    ))}
  </div>
</div>
